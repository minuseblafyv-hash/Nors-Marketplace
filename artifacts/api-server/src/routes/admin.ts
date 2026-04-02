import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable, ordersTable, supportMessagesTable } from "@workspace/db/schema";
import { eq, count, sql } from "drizzle-orm";
import { AdminLoginBody } from "@workspace/api-zod";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "nors_admin_2025";

router.post("/login", async (req, res) => {
  const { password } = AdminLoginBody.parse(req.body);
  if (password === ADMIN_PASSWORD) {
    res.json({ success: true, token: "admin_session_valid" });
  } else {
    res.status(401).json({ success: false, token: null });
  }
});

router.get("/stats", async (_req, res) => {
  const [totalProductsResult] = await db.select({ count: count() }).from(productsTable);
  const [totalOrdersResult] = await db.select({ count: count() }).from(ordersTable);
  const [pendingOrdersResult] = await db
    .select({ count: count() })
    .from(ordersTable)
    .where(eq(ordersTable.status, "pending"));
  const [revenueResult] = await db
    .select({ total: sql<number>`COALESCE(SUM(CAST(total_amount AS numeric)), 0)` })
    .from(ordersTable);
  const [unreadResult] = await db
    .select({ count: count() })
    .from(supportMessagesTable)
    .where(eq(supportMessagesTable.isRead, false));
  const [fashionResult] = await db
    .select({ count: count() })
    .from(productsTable)
    .where(eq(productsTable.type, "fashion"));
  const [devicesResult] = await db
    .select({ count: count() })
    .from(productsTable)
    .where(eq(productsTable.type, "device"));

  res.json({
    totalProducts: totalProductsResult.count,
    totalOrders: totalOrdersResult.count,
    pendingOrders: pendingOrdersResult.count,
    totalRevenue: Number(revenueResult.total),
    openSupportTickets: unreadResult.count,
    totalFashionItems: fashionResult.count,
    totalDevices: devicesResult.count,
  });
});

export default router;
