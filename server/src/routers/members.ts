import { z } from 'zod';
import { router, publicProcedure, adminProcedure } from '../trpc';
import { members } from '../db/schema';
import { eq, desc, like, sql } from 'drizzle-orm';

export const membersRouter = router({
  list: publicProcedure
    .input(z.object({
      industry: z.string().optional(),
      tier: z.string().optional(),
      country: z.string().optional(),
      search: z.string().optional(),
      featured: z.boolean().optional(),
      limit: z.number().min(1).max(100).default(50),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ ctx, input }) => {
      let conditions = [];
      if (input?.industry) conditions.push(eq(members.industry, input.industry));
      if (input?.tier) conditions.push(eq(members.tier, input.tier as any));
      if (input?.country) conditions.push(eq(members.country, input.country));
      if (input?.featured) conditions.push(eq(members.isFeatured, true));
      if (input?.search) conditions.push(like(members.companyName, `%${input.search}%`));

      const where = conditions.length > 0
        ? sql`${conditions.reduce((a, b) => sql`${a} AND ${b}`)}`
        : undefined;

      const items = await ctx.db.select().from(members)
        .where(where)
        .orderBy(desc(members.createdAt))
        .limit(input?.limit || 50)
        .offset(input?.offset || 0);

      const [{ count }] = await ctx.db.select({ count: sql<number>`count(*)` }).from(members).where(where);

      return { items, total: count };
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const [member] = await ctx.db.select().from(members).where(eq(members.slug, input.slug));
      if (!member) throw new Error('Member not found');
      return member;
    }),

  create: adminProcedure
    .input(z.object({
      companyName: z.string().min(1),
      slug: z.string().min(1),
      logo: z.string().optional(),
      description: z.string().optional(),
      website: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      country: z.string().optional(),
      industry: z.string().optional(),
      tier: z.enum(['platinum', 'gold', 'silver', 'bronze', 'startup']).default('bronze'),
      contactPerson: z.string().optional(),
      contactTitle: z.string().optional(),
      foundedYear: z.number().optional(),
      employees: z.string().optional(),
      isActive: z.boolean().default(true),
      isFeatured: z.boolean().default(false),
      socialLinks: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(members).values(input);
      return { id: result.insertId, success: true };
    }),

  update: adminProcedure
    .input(z.object({
      id: z.number(),
      companyName: z.string().min(1).optional(),
      slug: z.string().min(1).optional(),
      logo: z.string().optional(),
      description: z.string().optional(),
      website: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      country: z.string().optional(),
      industry: z.string().optional(),
      tier: z.enum(['platinum', 'gold', 'silver', 'bronze', 'startup']).optional(),
      contactPerson: z.string().optional(),
      contactTitle: z.string().optional(),
      foundedYear: z.number().optional(),
      employees: z.string().optional(),
      isActive: z.boolean().optional(),
      isFeatured: z.boolean().optional(),
      socialLinks: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      await ctx.db.update(members).set(data).where(eq(members.id, id));
      return { success: true };
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(members).where(eq(members.id, input.id));
      return { success: true };
    }),
});
