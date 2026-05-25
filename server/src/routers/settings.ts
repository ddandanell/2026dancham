import { z } from 'zod';
import { router, publicProcedure, adminProcedure } from '../trpc';
import { globalSettings } from '../db/schema';
import { eq } from 'drizzle-orm';

export const settingsRouter = router({
  get: publicProcedure.query(async ({ ctx }) => {
    const [settings] = await ctx.db.select().from(globalSettings).where(eq(globalSettings.id, 1));
    return settings || null;
  }),

  update: adminProcedure
    .input(z.object({
      companyName: z.string().optional(),
      tagline: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      facebookUrl: z.string().optional(),
      linkedinUrl: z.string().optional(),
      instagramUrl: z.string().optional(),
      youtubeUrl: z.string().optional(),
      bankName: z.string().optional(),
      bankAccount: z.string().optional(),
      bankSwift: z.string().optional(),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
      seoKeywords: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [existing] = await ctx.db.select().from(globalSettings).where(eq(globalSettings.id, 1));
      if (existing) {
        await ctx.db.update(globalSettings).set(input).where(eq(globalSettings.id, 1));
      } else {
        await ctx.db.insert(globalSettings).values({ id: 1, ...input });
      }
      return { success: true };
    }),
});
