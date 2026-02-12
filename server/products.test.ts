import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Products Router", () => {
  it("should list products", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it("should get product by id", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.getById({ id: 1 });

    expect(result === null || typeof result === "object").toBe(true);
  });

  it("should create a product", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.create({
      name: "Test Product",
      price: 100,
    });

    expect(result).toEqual({ success: true });
  });

  it("should update a product", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.update({
      id: 1,
      name: "Updated Product",
      price: 150,
    });

    expect(result).toEqual({ success: true });
  });

  it("should delete a product", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.delete({ id: 1 });

    expect(result).toEqual({ success: true });
  });
});

describe("Categories Router", () => {
  it("should list categories", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.categories.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it("should create a category", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.categories.create({
      name: "Test Category",
    });

    expect(result).toEqual({ success: true });
  });
});

describe("Payments Router", () => {
  it("should initiate multicaixa payment", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.payments.initiateMulticaixa({
      amount: 50000,
      orderId: "ORD-123",
    });

    expect(result).toHaveProperty("transactionId");
    expect(result).toHaveProperty("status");
    expect(result.status).toBe("pending");
  });

  it("should confirm payment", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.payments.confirmPayment({
      transactionId: "TXN-123",
      code: "123456",
    });

    expect(result).toEqual({ success: true });
  });
});

describe("Biometrics Router", () => {
  it("should register facial biometrics", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.biometrics.register({
      faceData: "base64_encoded_face_data",
    });

    expect(result).toHaveProperty("success");
    expect(result).toHaveProperty("biometricId");
    expect(result.success).toBe(true);
  });

  it("should authenticate with facial biometrics", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.biometrics.authenticate({
      faceData: "base64_encoded_face_data",
    });

    expect(result).toHaveProperty("success");
    expect(result).toHaveProperty("verified");
    expect(result.success).toBe(true);
  });
});
