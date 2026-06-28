import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sntLeadsTable = pgTable("snt_leads", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull(),
  name: text("name"),
  email: text("email"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSntLeadSchema = createInsertSchema(sntLeadsTable).omit({ id: true, createdAt: true });
export type InsertSntLead = z.infer<typeof insertSntLeadSchema>;
export type SntLead = typeof sntLeadsTable.$inferSelect;
