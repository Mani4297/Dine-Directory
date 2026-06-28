import { Router } from "express";
import { db, sntLeadsTable, sntLoyaltyCustomersTable, sntPreordersTable, sntFeedbackTable } from "@workspace/db";
import { count, avg, desc } from "drizzle-orm";

const router = Router();

router.get("/snt/admin/stats", async (_req, res) => {
  const [[{ value: totalLeads }], [{ value: totalLoyalty }], [{ value: totalPreorders }], [{ value: totalFeedback }], [{ value: avgRating }], recentPreorders] =
    await Promise.all([
      db.select({ value: count() }).from(sntLeadsTable),
      db.select({ value: count() }).from(sntLoyaltyCustomersTable),
      db.select({ value: count() }).from(sntPreordersTable),
      db.select({ value: count() }).from(sntFeedbackTable),
      db.select({ value: avg(sntFeedbackTable.rating) }).from(sntFeedbackTable),
      db.select().from(sntPreordersTable).orderBy(desc(sntPreordersTable.createdAt)).limit(5),
    ]);

  res.json({
    totalLeads: Number(totalLeads),
    totalLoyaltyCustomers: Number(totalLoyalty),
    totalPreorders: Number(totalPreorders),
    totalFeedback: Number(totalFeedback),
    avgRating: avgRating ? Number(Number(avgRating).toFixed(1)) : 0,
    recentPreorders: recentPreorders.map((p) => ({ ...p, createdAt: p.createdAt.toISOString() })),
  });
});

export default router;
