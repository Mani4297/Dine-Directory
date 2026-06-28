import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sntPreordersTable = pgTable("snt_preorders", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  items: text("items").notNull(),
  pickupTime: text("pickup_time").notNull(),
  notes: text("notes"),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSntPreorderSchema = createInsertSchema(sntPreordersTable).omit({
  id: true,
  status: true,
  createdAt: true,
});
export type InsertSntPreorder = z.infer<typeof insertSntPreorderSchema>;
export type SntPreorder = typeof sntPreordersTable.$inferSelect;
