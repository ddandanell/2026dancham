import { z } from 'zod';
import { router, publicProcedure, adminProcedure, editorProcedure } from '../trpc';
import { events, eventRegistrations } from '../db/schema';
import { eq, desc, gte, and } from 'drizzle-orm';

export const eventsRouter = router({
  list: publicProcedure
    .input(z.object({
      upcoming: z.boolean().optional(),
      featured: z.boolean().optional(),
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [];
      if (input?.upcoming) conditions.push(gte(events.startDate, new Date()));
      if (input?.featured) conditions.push(eq(events.isFeatured, true));
      const where = conditions.length > 0 ? and(...conditions) : undefined;
      const items = await ctx.db.select().from(events)
        .where(where)
        .orderBy(desc(events.startDate))
        .limit(input?.limit || 20)
        .offset(input?.offset || 0);
      return { items, total: items.length };
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const [event] = await ctx.db.select().from(events).where(eq(events.slug, input.slug));
      if (!event) throw new Error('Event not found');
      return event;
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const [event] = await ctx.db.select().from(events).where(eq(events.id, input.id));
      if (!event) throw new Error('Event not found');
      return event;
    }),

  create: editorProcedure
    .input(z.object({
      title: z.string().min(1),
      slug: z.string().min(1),
      description: z.string().min(1),
      shortDescription: z.string().optional(),
      featuredImage: z.string().optional(),
      gallery: z.array(z.string()).optional(),
      eventType: z.string().optional(),
      venue: z.string().optional(),
      address: z.string().optional(),
      startDate: z.string(),
      endDate: z.string().optional(),
      registrationDeadline: z.string().optional(),
      maxAttendees: z.number().optional(),
      price: z.string().optional(),
      currency: z.string().optional(),
      isPublished: z.boolean().default(false),
      isFeatured: z.boolean().default(false),
      agenda: z.string().optional(),
      speakers: z.string().optional(),
      tags: z.string().optional(),
      customFields: z.record(z.string()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(events).values({
        ...input,
        startDate: new Date(input.startDate),
        endDate: input.endDate ? new Date(input.endDate) : null,
        registrationDeadline: input.registrationDeadline ? new Date(input.registrationDeadline) : null,
      });
      return { id: result.insertId, success: true };
    }),

  update: editorProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().min(1).optional(),
      slug: z.string().min(1).optional(),
      description: z.string().min(1).optional(),
      shortDescription: z.string().optional(),
      featuredImage: z.string().optional(),
      gallery: z.array(z.string()).optional(),
      eventType: z.string().optional(),
      venue: z.string().optional(),
      address: z.string().optional(),
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      registrationDeadline: z.string().optional(),
      maxAttendees: z.number().optional(),
      price: z.string().optional(),
      currency: z.string().optional(),
      isPublished: z.boolean().optional(),
      isFeatured: z.boolean().optional(),
      agenda: z.string().optional(),
      speakers: z.string().optional(),
      tags: z.string().optional(),
      customFields: z.record(z.string()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      await ctx.db.update(events).set({
        ...data,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : null,
        registrationDeadline: data.registrationDeadline ? new Date(data.registrationDeadline) : null,
      }).where(eq(events.id, id));
      return { success: true };
    }),

  delete: editorProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(events).where(eq(events.id, input.id));
      return { success: true };
    }),

  register: publicProcedure
    .input(z.object({
      eventId: z.number(),
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      company: z.string().optional(),
      jobTitle: z.string().optional(),
      dietaryRequirements: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [result] = await ctx.db.insert(eventRegistrations).values(input);
      return { id: result.insertId, success: true };
    }),

  registrations: adminProcedure
    .input(z.object({ eventId: z.number() }))
    .query(async ({ ctx, input }) => {
      const items = await ctx.db.select().from(eventRegistrations).where(eq(eventRegistrations.eventId, input.eventId));
      return { items };
    }),
});
