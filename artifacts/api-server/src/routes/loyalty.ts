import { Router } from "express";
import { db, loyaltyCustomersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { LoyaltyCheckinBody, GetLoyaltyStatusQueryParams } from "@workspace/api-zod";

const router = Router();

function computeRewardLevel(visits: number): string {
  if (visits >= 20) return "gold";
  if (visits >= 10) return "silver";
  return "bronze";
}

function generateCoupon(phone: string, visits: number): string | null {
  if (visits >= 5) {
    return `PKD-${phone.slice(-4)}-${visits}`;
  }
  return null;
}

function formatCustomer(c: typeof loyaltyCustomersTable.$inferSelect) {
  return {
    ...c,
    couponCode: c.couponCode ?? null,
    createdAt: c.createdAt.toISOString(),
  };
}

router.get("/loyalty/status", async (req, res) => {
  const parsed = GetLoyaltyStatusQueryParams.safeParse({ phone: req.query.phone });
  if (!parsed.success || !parsed.data.phone) {
    res.status(400).json({ error: "Phone is required" });
    return;
  }
  const [customer] = await db
    .select()
    .from(loyaltyCustomersTable)
    .where(eq(loyaltyCustomersTable.phone, parsed.data.phone));
  if (!customer) {
    res.status(404).json({ error: "Customer not found" });
    return;
  }
  res.json(formatCustomer(customer));
});

router.post("/loyalty/checkin", async (req, res) => {
  const parsed = LoyaltyCheckinBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { phone, name } = parsed.data;

  const existing = await db
    .select()
    .from(loyaltyCustomersTable)
    .where(eq(loyaltyCustomersTable.phone, phone));

  if (existing.length > 0) {
    const current = existing[0];
    const newVisits = current.visits + 1;
    const newPoints = current.points + 10;
    const newLevel = computeRewardLevel(newVisits);
    const newCoupon = generateCoupon(phone, newVisits);

    const [updated] = await db
      .update(loyaltyCustomersTable)
      .set({
        visits: newVisits,
        points: newPoints,
        rewardLevel: newLevel,
        couponCode: newCoupon,
      })
      .where(eq(loyaltyCustomersTable.phone, phone))
      .returning();
    res.json(formatCustomer(updated));
  } else {
    const [created] = await db
      .insert(loyaltyCustomersTable)
      .values({
        phone,
        name,
        visits: 1,
        points: 10,
        rewardLevel: "bronze",
        couponCode: null,
      })
      .returning();
    res.json(formatCustomer(created));
  }
});

router.get("/loyalty/customers", async (_req, res) => {
  const customers = await db.select().from(loyaltyCustomersTable);
  res.json(customers.map(formatCustomer));
});

export default router;
