import { Router } from "express";
import { db } from "@workspace/db";
import { paymentMethodsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import {
  CreatePaymentMethodBody,
  UpdatePaymentMethodParams,
  UpdatePaymentMethodBody,
  DeletePaymentMethodParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/", async (_req, res) => {
  const methods = await db.select().from(paymentMethodsTable).orderBy(paymentMethodsTable.createdAt);
  res.json(methods);
});

router.post("/", async (req, res) => {
  const data = CreatePaymentMethodBody.parse(req.body);
  const [method] = await db.insert(paymentMethodsTable).values(data).returning();
  res.status(201).json(method);
});

router.put("/:id", async (req, res) => {
  const { id } = UpdatePaymentMethodParams.parse({ id: Number(req.params.id) });
  const data = UpdatePaymentMethodBody.parse(req.body);
  const [method] = await db
    .update(paymentMethodsTable)
    .set(data)
    .where(eq(paymentMethodsTable.id, id))
    .returning();
  if (!method) return res.status(404).json({ error: "Not found" });
  res.json(method);
});

router.delete("/:id", async (req, res) => {
  const { id } = DeletePaymentMethodParams.parse({ id: Number(req.params.id) });
  await db.delete(paymentMethodsTable).where(eq(paymentMethodsTable.id, id));
  res.json({ success: true });
});

export default router;
