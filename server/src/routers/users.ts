import { z } from 'zod';
import { router, adminProcedure } from '../trpc';
import { users } from '../db/schema';
import { eq, desc } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

export const usersRouter = router({
  list: adminProcedure
    .query(async ({ ctx }) => {
      const items = await ctx.db.select().from(users).orderBy(desc(users.createdAt));
      return { items };
    }),

  create: adminProcedure
    .input(z.object({
      email: z.string().email(),
      name: z.string().min(1),
      password: z.string().min(6),
      role: z.enum(['admin', 'editor']).default('editor'),
    }))
    .mutation(async ({ ctx, input }) => {
      const passwordHash = await bcrypt.hash(input.password, 10);
      const [result] = await ctx.db.insert(users).values({
        email: input.email,
        name: input.name,
        passwordHash,
        role: input.role,
      });
      return { id: result.insertId, success: true };
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      email: z.string().email().optional(),
      role: z.enum(['admin', 'editor']).optional(),
      password: z.string().min(6).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, password, ...data } = input;
      const updateData: any = { ...data };
      if (password) {
        updateData.passwordHash = await bcrypt.hash(password, 10);
      }
      await ctx.db.update(users).set(updateData).where(eq(users.id, id));
      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(users).where(eq(users.id, input.id));
      return { success: true };
    }),
});
