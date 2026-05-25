import { z } from 'zod';
import { router, publicProcedure, editorProcedure } from '../trpc';
import { newsArticles } from '../db/schema';
import { eq, desc, like, sql } from 'drizzle-orm';

export const newsRouter = router({
  list: publicProcedure
    .input(z.object({
      category: z.string().optional(),
      search: z.string().optional(),
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [];
      if (input?.category) conditions.push(eq(newsArticles.category, input.category));
      if (input?.search) conditions.push(like(newsArticles.title, `%${input.search}%`));

      const where = conditions.length > 0
        ? sql`${conditions.reduce((a, b) => sql`${a} AND ${b}`)}`
        : undefined;

      const items = await ctx.db.select().from(newsArticles)
        .where(where)
        .orderBy(desc(newsArticles.publishedAt))
        .limit(input?.limit || 20)
        .offset(input?.offset || 0);

      const [{ count }] = await ctx.db.select({ count: sql<number>`count(*)` }).from(newsArticles).where(where);

      return { items, total: count };
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const [article] = await ctx.db.select().from(newsArticles).where(eq(newsArticles.slug, input.slug));
      if (!article) throw new Error('Article not found');
      await ctx.db.update(newsArticles).set({ viewCount: (article.viewCount || 0) + 1 }).where(eq(newsArticles.id, article.id));
      return article;
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const [article] = await ctx.db.select().from(newsArticles).where(eq(newsArticles.id, input.id));
      if (!article) throw new Error('Article not found');
      return article;
    }),

  create: editorProcedure
    .input(z.object({
      title: z.string().min(1),
      slug: z.string().min(1),
      excerpt: z.string().optional(),
      content: z.string().min(1),
      featuredImage: z.string().optional(),
      category: z.string().optional(),
      author: z.string().optional(),
      authorImage: z.string().optional(),
      tags: z.string().optional(),
      publishedAt: z.string().optional(),
      isPublished: z.boolean().default(false),
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      customFields: z.record(z.string()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(newsArticles).values({
        ...input,
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
      });
      return { id: result.insertId, success: true };
    }),

  update: editorProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().min(1).optional(),
      slug: z.string().min(1).optional(),
      excerpt: z.string().optional(),
      content: z.string().min(1).optional(),
      featuredImage: z.string().optional(),
      category: z.string().optional(),
      author: z.string().optional(),
      authorImage: z.string().optional(),
      tags: z.string().optional(),
      publishedAt: z.string().optional(),
      isPublished: z.boolean().optional(),
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      customFields: z.record(z.string()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      await ctx.db.update(newsArticles).set({
        ...data,
        publishedAt: data.publishedAt ? new Date(data.publishedAt) : undefined,
      }).where(eq(newsArticles.id, id));
      return { success: true };
    }),

  delete: editorProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(newsArticles).where(eq(newsArticles.id, input.id));
      return { success: true };
    }),
});
