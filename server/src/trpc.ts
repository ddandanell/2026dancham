import { initTRPC } from '@trpc/server';
import { type CreateExpressContextOptions } from '@trpc/server/adapters/express';
import superjson from 'superjson';
import jwt from 'jsonwebtoken';
import { db } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'dancham-super-secret-2026';

export interface UserPayload {
  id: number;
  email: string;
  name: string;
  role: string;
}

export const createContext = async ({ req, res }: CreateExpressContextOptions) => {
  const token = req.headers.authorization?.replace('Bearer ', '') || req.cookies?.token;
  let user: UserPayload | null = null;

  if (token) {
    try {
      user = jwt.verify(token, JWT_SECRET) as UserPayload;
    } catch {
      user = null;
    }
  }

  return { req, res, db, user };
};

export type Context = Awaited<ReturnType<typeof createContext>>;

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

export const authedProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.user) {
    throw new Error('UNAUTHORIZED');
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const adminProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.user || ctx.user.role !== 'admin') {
    throw new Error('FORBIDDEN');
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const editorProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.user || !['admin', 'editor'].includes(ctx.user.role)) {
    throw new Error('FORBIDDEN');
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});
