import { pgTable, serial, text, integer, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sntLoyaltyCustomersTable = pgTable("snt_loyalty_customers", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull().unique(),
  name: text("name").notNull(),
  visits: integer("visits").default(0).notNull(),
  birthday: date("birthday"),
  lastFreeMealAt: timestamp("last_free_meal_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSntLoyaltyCustomerSchema = createInsertSchema(sntLoyaltyCustomersTable).omit({
  id: true,
  lastFreeMealAt: true,
  createdAt: true,
});
export type InsertSntLoyaltyCustomer = z.infer<typeof insertSntLoyaltyCustomerSchema>;
export type SntLoyaltyCustomer = typeof sntLoyaltyCustomersTable.$inferSelect;
