import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db/schema";
import { eq, ilike, or, and } from "drizzle-orm";
import {
  CreateProductBody,
  UpdateProductBody,
  GetProductParams,
  DeleteProductParams,
  UpdateProductParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  const { category, search, type } = req.query as Record<string, string>;
  let query = db.select().from(productsTable).$dynamic();

  const filters = [];
  if (type && type !== "all") {
    filters.push(eq(productsTable.type, type));
  }
  if (category && category !== "all") {
    filters.push(eq(productsTable.category, category));
  }
  if (search) {
    filters.push(
      or(
        ilike(productsTable.name, `%${search}%`),
        ilike(productsTable.brand, `%${search}%`),
        ilike(productsTable.category, `%${search}%`),
      )!,
    );
  }

  if (filters.length > 0) {
    query = query.where(and(...filters));
  }

  const products = await query.orderBy(productsTable.createdAt);
  res.json(products);
});

router.post("/", async (req, res) => {
  const data = CreateProductBody.parse(req.body);
  const [product] = await db
    .insert(productsTable)
    .values({
      ...data,
      price: String(data.price),
      originalPrice: data.originalPrice ? String(data.originalPrice) : null,
    })
    .returning();
  res.status(201).json(product);
});

router.get("/:id", async (req, res) => {
  const { id } = GetProductParams.parse({ id: Number(req.params.id) });
  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, id));
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
});

router.put("/:id", async (req, res) => {
  const { id } = UpdateProductParams.parse({ id: Number(req.params.id) });
  const data = UpdateProductBody.parse(req.body);
  const [product] = await db
    .update(productsTable)
    .set({
      ...data,
      price: data.price !== undefined ? String(data.price) : undefined,
      originalPrice:
        data.originalPrice !== undefined
          ? String(data.originalPrice)
          : undefined,
    })
    .where(eq(productsTable.id, id))
    .returning();
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
});

router.delete("/:id", async (req, res) => {
  const { id } = DeleteProductParams.parse({ id: Number(req.params.id) });
  await db.delete(productsTable).where(eq(productsTable.id, id));
  res.json({ success: true });
});

export default router;
