import { z } from 'zod';
import { router, publicProcedure, adminProcedure } from '../trpc';
import { regionalPartners } from '../db/schema';
import { eq, sql } from 'drizzle-orm';

export const partnersRouter = router({
  list: publicProcedure
    .input(z.object({
      type: z.string().optional(),
      limit: z.number().min(1).max(100).default(50),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ ctx, input }) => {
      let conditions = [];
      if (input?.type) conditions.push(eq(regionalPartners.type, input.type));
      
      const where = conditions.length > 0
        ? sql`${conditions.reduce((a, b) => sql`${a} AND ${b}`)}`
        : undefined;

      const items = await ctx.db.select().from(regionalPartners)
        .where(where)
        .orderBy(regionalPartners.displayOrder)
        .limit(input?.limit || 50)
        .offset(input?.offset || 0);

      const [{ count }] = await ctx.db.select({ count: sql<number>`count(*)` }).from(regionalPartners).where(where);

      return { items, total: count };
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const [partner] = await ctx.db.select().from(regionalPartners).where(eq(regionalPartners.slug, input.slug));
      if (!partner) throw new Error('Partner not found');
      return partner;
    }),

  create: adminProcedure
    .input(z.object({
      name: z.string().min(1),
      slug: z.string().min(1),
      logo: z.string().optional(),
      website: z.string().optional(),
      country: z.string().optional(),
      description: z.string().optional(),
      type: z.string().optional(),
      displayOrder: z.number().default(0),
      isActive: z.boolean().default(true),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(regionalPartners).values(input);
      return { id: result.insertId, success: true };
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      slug: z.string().min(1).optional(),
      logo: z.string().optional(),
      website: z.string().optional(),
      country: z.string().optional(),
      description: z.string().optional(),
      type: z.string().optional(),
      displayOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      await ctx.db.update(regionalPartners).set(data).where(eq(regionalPartners.id, id));
      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(regionalPartners).where(eq(regionalPartners.id, input.id));
      return { success: true };
    }),
});
