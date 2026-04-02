import { pgTable, serial, text, numeric, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  category: text("category").notNull(),
  type: text("type").notNull().default("device"),
  price: numeric("price", { precision: 12, scale: 2 }).notNull(),
  originalPrice: numeric("original_price", { precision: 12, scale: 2 }),
  imageUrl: text("image_url").notNull(),
  description: text("description"),
  inStock: boolean("in_stock").notNull().default(true),
  stockCount: integer("stock_count").default(0),
  rating: numeric("rating", { precision: 3, scale: 1 }).default("5.0"),
  isUserAd: boolean("is_user_ad").notNull().default(false),
  sellerName: text("seller_name"),
  condition: text("condition"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertProductSchema = createInsertSchema(productsTable).omit({ id: true, createdAt: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;
