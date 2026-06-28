import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sntGreetingsTable = pgTable("snt_greetings", {
  id: serial("id").primaryKey(),
  festival: text("festival").notNull(),
  message: text("message").notNull(),
  scheduledAt: timestamp("scheduled_at"),
  sentCount: integer("sent_count").default(0).notNull(),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSntGreetingSchema = createInsertSchema(sntGreetingsTable).omit({
  id: true,
  sentCount: true,
  status: true,
  createdAt: true,
});
export type InsertSntGreeting = z.infer<typeof insertSntGreetingSchema>;
export type SntGreeting = typeof sntGreetingsTable.$inferSelect;
