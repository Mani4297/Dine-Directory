import { Router } from "express";
import { db, sntFeedbackTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { SntSubmitFeedbackBody } from "@workspace/api-zod";

const router = Router();

function fmt(f: typeof sntFeedbackTable.$inferSelect) {
  return { ...f, createdAt: f.createdAt.toISOString() };
}

router.post("/snt/feedback", async (req, res) => {
  const parsed = SntSubmitFeedbackBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { name, phone, rating, message } = parsed.data;
  const [feedback] = await db
    .insert(sntFeedbackTable)
    .values({ name, phone: phone ?? null, rating, message })
    .returning();
  res.status(201).json(fmt(feedback));
});

router.get("/snt/feedback", async (_req, res) => {
  const items = await db.select().from(sntFeedbackTable).orderBy(desc(sntFeedbackTable.createdAt));
  res.json(items.map(fmt));
});

export default router;
