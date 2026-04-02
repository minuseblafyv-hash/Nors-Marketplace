import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import {
  CreateOrderBody,
  GetOrderParams,
  UpdateOrderStatusParams,
  UpdateOrderStatusBody,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const orders = await db
    .select()
    .from(ordersTable)
    .orderBy(ordersTable.createdAt);
  res.json(orders);
});

router.post("/", async (req, res) => {
  const data = CreateOrderBody.parse(req.body);
  const [order] = await db
    .insert(ordersTable)
    .values({
      ...data,
      totalAmount: String(data.totalAmount),
    })
    .returning();
  res.status(201).json(order);
});

router.get("/:id", async (req, res) => {
  const { id } = GetOrderParams.parse({ id: Number(req.params.id) });
  const [order] = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.id, id));
  if (!order) return res.status(404).json({ error: "Not found" });
  res.json(order);
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateOrderStatusParams.parse({ id: Number(req.params.id) });
  const data = UpdateOrderStatusBody.parse(req.body);
  const [order] = await db
    .update(ordersTable)
    .set(data)
    .where(eq(ordersTable.id, id))
    .returning();
  if (!order) return res.status(404).json({ error: "Not found" });
  res.json(order);
});

export default router;
