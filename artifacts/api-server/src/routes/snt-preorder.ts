import { Router } from "express";
import { db, sntPreordersTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { SntSubmitPreorderBody } from "@workspace/api-zod";

const router = Router();

function fmt(p: typeof sntPreordersTable.$inferSelect) {
  return { ...p, createdAt: p.createdAt.toISOString() };
}

router.post("/snt/preorder", async (req, res) => {
  const parsed = SntSubmitPreorderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { name, phone, items, pickupTime, notes } = parsed.data;
  const [order] = await db
    .insert(sntPreordersTable)
    .values({ name, phone, items, pickupTime, notes: notes ?? null })
    .returning();
  res.status(201).json(fmt(order));
});

router.get("/snt/preorder", async (_req, res) => {
  const orders = await db.select().from(sntPreordersTable).orderBy(desc(sntPreordersTable.createdAt));
  res.json(orders.map(fmt));
});

router.get("/snt/preorders", async (_req, res) => {
  const orders = await db.select().from(sntPreordersTable).orderBy(desc(sntPreordersTable.createdAt));
  res.json(orders.map(fmt));
});

export default router;
