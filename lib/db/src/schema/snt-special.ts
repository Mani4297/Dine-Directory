import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sntTodaysSpecialTable = pgTable("snt_todays_special", {
  id: serial("id").primaryKey(),
  item: text("item").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertSntTodaysSpecialSchema = createInsertSchema(sntTodaysSpecialTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertSntTodaysSpecial = z.infer<typeof insertSntTodaysSpecialSchema>;
export type SntTodaysSpecial = typeof sntTodaysSpecialTable.$inferSelect;
