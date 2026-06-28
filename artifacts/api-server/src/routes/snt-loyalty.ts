import { Router } from "express";
import { db, sntLoyaltyCustomersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { SntLoyaltyCheckinBody, SntGetLoyaltyStatusQueryParams } from "@workspace/api-zod";

const router = Router();

function formatCustomer(c: typeof sntLoyaltyCustomersTable.$inferSelect) {
  const nextFreeMealAt = Math.ceil(c.visits / 10) * 10;
  return {
    id: c.id,
    phone: c.phone,
    name: c.name,
    visits: c.visits,
    birthday: c.birthday ?? null,
    nextFreeMealAt,
    lastFreeMealAt: c.lastFreeMealAt ? c.lastFreeMealAt.toISOString() : null,
    createdAt: c.createdAt.toISOString(),
  };
}

router.get("/snt/loyalty/status", async (req, res) => {
  const parsed = SntGetLoyaltyStatusQueryParams.safeParse({ phone: req.query.phone });
  if (!parsed.success) {
    res.status(400).json({ error: "Phone is required" });
    return;
  }
  const [customer] = await db
    .select()
    .from(sntLoyaltyCustomersTable)
    .where(eq(sntLoyaltyCustomersTable.phone, parsed.data.phone));

  if (!customer) {
    res.status(404).json({ error: "Customer not found" });
    return;
  }
  res.json(formatCustomer(customer));
});

router.post("/snt/loyalty/checkin", async (req, res) => {
  const parsed = SntLoyaltyCheckinBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { phone, name, birthday } = parsed.data;

  const [existing] = await db
    .select()
    .from(sntLoyaltyCustomersTable)
    .where(eq(sntLoyaltyCustomersTable.phone, phone));

  if (existing) {
    const newVisits = existing.visits + 1;
    const isFreeVisit = newVisits % 10 === 0;
    const [updated] = await db
      .update(sntLoyaltyCustomersTable)
      .set({
        visits: newVisits,
        ...(isFreeVisit ? { lastFreeMealAt: new Date() } : {}),
        ...(birthday && !existing.birthday ? { birthday } : {}),
      })
      .where(eq(sntLoyaltyCustomersTable.id, existing.id))
      .returning();
    res.json(formatCustomer(updated));
  } else {
    const [created] = await db
      .insert(sntLoyaltyCustomersTable)
      .values({ phone, name, visits: 1, birthday: birthday ?? null })
      .returning();
    res.json(formatCustomer(created));
  }
});

router.get("/snt/loyalty/customers", async (_req, res) => {
  const customers = await db.select().from(sntLoyaltyCustomersTable);
  res.json(customers.map(formatCustomer));
});

export default router;
