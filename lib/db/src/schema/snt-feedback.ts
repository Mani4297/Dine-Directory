import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sntFeedbackTable = pgTable("snt_feedback", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone"),
  rating: integer("rating").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSntFeedbackSchema = createInsertSchema(sntFeedbackTable).omit({
  id: true,
  createdAt: true,
});
export type InsertSntFeedback = z.infer<typeof insertSntFeedbackSchema>;
export type SntFeedback = typeof sntFeedbackTable.$inferSelect;
