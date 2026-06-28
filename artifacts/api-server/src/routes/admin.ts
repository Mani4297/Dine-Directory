import { Router } from "express";
import { db, leadsTable, loyaltyCustomersTable, contactsTable } from "@workspace/db";
import { desc, count, eq } from "drizzle-orm";

const router = Router();

router.get("/admin/stats", async (_req, res) => {
  const [
    [{ value: totalLeads }],
    [{ value: totalLoyaltyCustomers }],
    [{ value: totalContacts }],
    recentLeads,
    bronzeCount,
    silverCount,
    goldCount,
  ] = await Promise.all([
    db.select({ value: count() }).from(leadsTable),
    db.select({ value: count() }).from(loyaltyCustomersTable),
    db.select({ value: count() }).from(contactsTable),
    db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt)).limit(5),
    db.select({ value: count() }).from(loyaltyCustomersTable).where(eq(loyaltyCustomersTable.rewardLevel, "bronze")),
    db.select({ value: count() }).from(loyaltyCustomersTable).where(eq(loyaltyCustomersTable.rewardLevel, "silver")),
    db.select({ value: count() }).from(loyaltyCustomersTable).where(eq(loyaltyCustomersTable.rewardLevel, "gold")),
  ]);

  res.json({
    totalLeads: Number(totalLeads),
    totalLoyaltyCustomers: Number(totalLoyaltyCustomers),
    totalContacts: Number(totalContacts),
    recentLeads: recentLeads.map((l) => ({ ...l, createdAt: l.createdAt.toISOString() })),
    loyaltyByLevel: {
      bronze: Number(bronzeCount[0]?.value ?? 0),
      silver: Number(silverCount[0]?.value ?? 0),
      gold: Number(goldCount[0]?.value ?? 0),
    },
  });
});

export default router;
