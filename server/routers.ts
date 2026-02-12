import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Products and Categories
  products: router({
    list: publicProcedure.query(async () => {
      // TODO: Implement database query
      return [];
    }),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        // TODO: Implement database query
        return null;
      }),
    create: publicProcedure
      .input(z.object({ name: z.string(), price: z.number() }))
      .mutation(async ({ input }) => {
        // TODO: Implement database insert
        return { success: true };
      }),
    update: publicProcedure
      .input(z.object({ id: z.number(), name: z.string().optional(), price: z.number().optional() }))
      .mutation(async ({ input }) => {
        // TODO: Implement database update
        return { success: true };
      }),
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        // TODO: Implement database delete
        return { success: true };
      }),
  }),

  categories: router({
    list: publicProcedure.query(async () => {
      // TODO: Implement database query
      return [];
    }),
    create: publicProcedure
      .input(z.object({ name: z.string() }))
      .mutation(async ({ input }) => {
        // TODO: Implement database insert
        return { success: true };
      }),
  }),

  // Payments
  payments: router({
    initiateMulticaixa: publicProcedure
      .input(z.object({ amount: z.number(), orderId: z.string() }))
      .mutation(async ({ input }) => {
        // TODO: Implement Multicaixa Express integration
        return { transactionId: "TXN-" + Date.now(), status: "pending" };
      }),
    confirmPayment: publicProcedure
      .input(z.object({ transactionId: z.string(), code: z.string() }))
      .mutation(async ({ input }) => {
        // TODO: Implement payment confirmation
        return { success: true };
      }),
  }),

  // Biometrics
  biometrics: router({
    register: publicProcedure
      .input(z.object({ faceData: z.string() }))
      .mutation(async ({ input }) => {
        // TODO: Implement facial biometrics registration
        return { success: true, biometricId: "BIO-" + Date.now() };
      }),
    authenticate: publicProcedure
      .input(z.object({ faceData: z.string() }))
      .mutation(async ({ input }) => {
        // TODO: Implement facial biometrics authentication
        return { success: true, verified: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
