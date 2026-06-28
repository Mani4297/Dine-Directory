import { Router } from "express";
import { db, sntTodaysSpecialTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { SntUpdateSpecialBody } from "@workspace/api-zod";

const router = Router();

router.get("/snt/special", async (_req, res) => {
  const [special] = await db.select().from(sntTodaysSpecialTable).orderBy(desc(sntTodaysSpecialTable.updatedAt)).limit(1);
  if (!special) {
    res.status(404).json({ error: "No special set today" });
    return;
  }
  res.json({ ...special, updatedAt: special.updatedAt.toISOString() });
});

router.put("/snt/special", async (req, res) => {
  const parsed = SntUpdateSpecialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { item, description, price } = parsed.data;
  const [special] = await db
    .insert(sntTodaysSpecialTable)
    .values({ item, description, price })
    .returning();
  res.json({ ...special, updatedAt: special.updatedAt.toISOString() });
});

export default router;
