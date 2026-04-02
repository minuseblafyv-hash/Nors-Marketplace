import { Router } from "express";
import { db } from "@workspace/db";
import { cartTable, productsTable } from "@workspace/db/schema";
import { eq, and } from "drizzle-orm";
import {
  AddToCartBody,
  UpdateCartItemBody,
  UpdateCartItemParams,
  RemoveFromCartParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const sessionId = req.query.sessionId as string;
  if (!sessionId) return res.status(400).json({ error: "sessionId required" });

  const items = await db
    .select()
    .from(cartTable)
    .where(eq(cartTable.sessionId, sessionId));

  const result = await Promise.all(
    items.map(async (item) => {
      const [product] = await db
        .select()
        .from(productsTable)
        .where(eq(productsTable.id, item.productId));
      return { ...item, product: product || null };
    }),
  );

  res.json(result);
});

router.post("/", async (req, res) => {
  const data = AddToCartBody.parse(req.body);
  const [existing] = await db
    .select()
    .from(cartTable)
    .where(
      and(
        eq(cartTable.sessionId, data.sessionId),
        eq(cartTable.productId, data.productId),
      ),
    );

  if (existing) {
    const [updated] = await db
      .update(cartTable)
      .set({ quantity: existing.quantity + data.quantity })
      .where(eq(cartTable.id, existing.id))
      .returning();
    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, updated.productId));
    return res.status(201).json({ ...updated, product: product || null });
  }

  const [item] = await db
    .insert(cartTable)
    .values(data)
    .returning();
  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, item.productId));
  res.status(201).json({ ...item, product: product || null });
});

router.patch("/:id", async (req, res) => {
  const { id } = UpdateCartItemParams.parse({ id: Number(req.params.id) });
  const data = UpdateCartItemBody.parse(req.body);
  const [item] = await db
    .update(cartTable)
    .set({ quantity: data.quantity })
    .where(eq(cartTable.id, id))
    .returning();
  if (!item) return res.status(404).json({ error: "Not found" });
  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, item.productId));
  res.json({ ...item, product: product || null });
});

router.delete("/clear", async (req, res) => {
  const sessionId = req.query.sessionId as string;
  if (!sessionId) return res.status(400).json({ error: "sessionId required" });
  await db.delete(cartTable).where(eq(cartTable.sessionId, sessionId));
  res.json({ success: true });
});

router.delete("/:id", async (req, res) => {
  const { id } = RemoveFromCartParams.parse({ id: Number(req.params.id) });
  await db.delete(cartTable).where(eq(cartTable.id, id));
  res.json({ success: true });
});

export default router;
