import { z } from 'zod';
import { router, publicProcedure, adminProcedure } from '../trpc';
import { pageContent, testimonials } from '../db/schema';
import { eq } from 'drizzle-orm';

export const pagesRouter = router({
  getByKey: publicProcedure
    .input(z.object({ key: z.string() }))
    .query(async ({ ctx, input }) => {
      const [page] = await ctx.db.select().from(pageContent).where(eq(pageContent.pageKey, input.key));
      return page || null;
    }),

  update: adminProcedure
    .input(z.object({
      pageKey: z.string(),
      title: z.string().optional(),
      subtitle: z.string().optional(),
      content: z.string().optional(),
      metaData: z.string().optional(),
      images: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { pageKey, ...data } = input;
      const [existing] = await ctx.db.select().from(pageContent).where(eq(pageContent.pageKey, pageKey));
      if (existing) {
        await ctx.db.update(pageContent).set(data).where(eq(pageContent.pageKey, pageKey));
      } else {
        await ctx.db.insert(pageContent).values({ pageKey, ...data });
      }
      return { success: true };
    }),

  testimonials: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.select().from(testimonials).where(eq(testimonials.isPublished, true));
  }),

  createTestimonial: adminProcedure
    .input(z.object({
      name: z.string().min(1),
      title: z.string().optional(),
      company: z.string().optional(),
      photo: z.string().optional(),
      quote: z.string().min(1),
      rating: z.number().min(1).max(5).default(5),
      isPublished: z.boolean().default(true),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(testimonials).values(input);
      return { id: result.insertId, success: true };
    }),

  deleteTestimonial: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(testimonials).where(eq(testimonials.id, input.id));
      return { success: true };
    }),
});
