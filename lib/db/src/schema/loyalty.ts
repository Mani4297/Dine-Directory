import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const loyaltyCustomersTable = pgTable("loyalty_customers", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull().unique(),
  name: text("name").notNull(),
  visits: integer("visits").default(0).notNull(),
  points: integer("points").default(0).notNull(),
  couponCode: text("coupon_code"),
  rewardLevel: text("reward_level").default("bronze").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLoyaltyCustomerSchema = createInsertSchema(loyaltyCustomersTable).omit({
  id: true,
  createdAt: true,
});
export type InsertLoyaltyCustomer = z.infer<typeof insertLoyaltyCustomerSchema>;
export type LoyaltyCustomer = typeof loyaltyCustomersTable.$inferSelect;
