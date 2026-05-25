import { z } from 'zod';
import { router, publicProcedure, editorProcedure } from '../trpc';
import { boardMembers } from '../db/schema';
import { eq, asc, desc, sql } from 'drizzle-orm';

export const boardRouter = router({
  list: publicProcedure
    .input(z.object({
      activeOnly: z.boolean().optional().default(true),
      limit: z.number().min(1).max(100).default(50),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [];
      if (input?.activeOnly) {
        conditions.push(eq(boardMembers.isActive, true));
      }
      const where = conditions.length > 0
        ? sql`${conditions.reduce((a, b) => sql`${a} AND ${b}`)}`
        : undefined;

      const items = await ctx.db.select().from(boardMembers)
        .where(where)
        .orderBy(asc(boardMembers.displayOrder), desc(boardMembers.createdAt))
        .limit(input?.limit || 50)
        .offset(input?.offset || 0);

      return { items };
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const [member] = await ctx.db.select().from(boardMembers).where(eq(boardMembers.id, input.id));
      if (!member) throw new Error('Board member not found');
      return member;
    }),

  create: editorProcedure
    .input(z.object({
      name: z.string().min(1),
      role: z.string().min(1),
      title: z.string().optional(),
      email: z.string().email().optional(),
      photo: z.string().optional(),
      bio: z.string().optional(),
      linkedinUrl: z.string().optional(),
      displayOrder: z.number().default(0),
      isActive: z.boolean().default(true),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(boardMembers).values(input);
      return { id: result.insertId, success: true };
    }),

  update: editorProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      role: z.string().min(1).optional(),
      title: z.string().optional(),
      email: z.string().email().optional(),
      photo: z.string().optional(),
      bio: z.string().optional(),
      linkedinUrl: z.string().optional(),
      displayOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      await ctx.db.update(boardMembers).set(data).where(eq(boardMembers.id, id));
      return { success: true };
    }),

  delete: editorProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(boardMembers).where(eq(boardMembers.id, input.id));
      return { success: true };
    }),
});
