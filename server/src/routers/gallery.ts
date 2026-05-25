import { z } from 'zod';
import { router, publicProcedure, adminProcedure } from '../trpc';
import { galleryItems } from '../db/schema';
import { eq, desc, sql } from 'drizzle-orm';

export const galleryRouter = router({
  list: publicProcedure
    .input(z.object({
      category: z.string().optional(),
      featured: z.boolean().optional(),
      limit: z.number().min(1).max(100).default(50),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ ctx, input }) => {
      let conditions = [];
      if (input?.category) conditions.push(eq(galleryItems.category, input.category));
      if (input?.featured) conditions.push(eq(galleryItems.isFeatured, true));
      
      const where = conditions.length > 0
        ? sql`${conditions.reduce((a, b) => sql`${a} AND ${b}`)}`
        : undefined;

      const items = await ctx.db.select().from(galleryItems)
        .where(where)
        .orderBy(desc(galleryItems.createdAt))
        .limit(input?.limit || 50)
        .offset(input?.offset || 0);

      const [{ count }] = await ctx.db.select({ count: sql<number>`count(*)` }).from(galleryItems).where(where);

      return { items, total: count };
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const [item] = await ctx.db.select().from(galleryItems).where(eq(galleryItems.id, input.id));
      if (!item) throw new Error('Gallery item not found');
      return item;
    }),

  create: adminProcedure
    .input(z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      imageUrl: z.string().min(1),
      eventId: z.number().optional(),
      category: z.string().optional(),
      tags: z.string().optional(),
      displayOrder: z.number().default(0),
      isFeatured: z.boolean().default(false),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(galleryItems).values(input);
      return { id: result.insertId, success: true };
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      imageUrl: z.string().optional(),
      eventId: z.number().optional(),
      category: z.string().optional(),
      tags: z.string().optional(),
      displayOrder: z.number().optional(),
      isFeatured: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      await ctx.db.update(galleryItems).set(data).where(eq(galleryItems.id, id));
      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(galleryItems).where(eq(galleryItems.id, input.id));
      return { success: true };
    }),
});
