import { Router } from "express";
import { db, sntLeadsTable } from "@workspace/db";
import { desc, count } from "drizzle-orm";
import { SntSubmitLeadBody, SntGetLeadsQueryParams } from "@workspace/api-zod";

const router = Router();

router.post("/snt/leads", async (req, res) => {
  const parsed = SntSubmitLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { phone, name, email } = parsed.data;
  const [lead] = await db
    .insert(sntLeadsTable)
    .values({ phone, name: name ?? null, email: email ?? null })
    .returning();
  res.status(201).json({ ...lead, createdAt: lead.createdAt.toISOString() });
});

router.get("/snt/leads", async (req, res) => {
  const parsed = SntGetLeadsQueryParams.safeParse({
    page: req.query.page ? Number(req.query.page) : 1,
    limit: req.query.limit ? Number(req.query.limit) : 20,
  });
  const page = parsed.success ? (parsed.data.page ?? 1) : 1;
  const limit = parsed.success ? (parsed.data.limit ?? 20) : 20;
  const offset = (page - 1) * limit;

  const [leads, [{ value: total }]] = await Promise.all([
    db.select().from(sntLeadsTable).orderBy(desc(sntLeadsTable.createdAt)).limit(limit).offset(offset),
    db.select({ value: count() }).from(sntLeadsTable),
  ]);

  res.json({
    leads: leads.map((l) => ({ ...l, createdAt: l.createdAt.toISOString() })),
    total: Number(total),
    page,
    limit,
  });
});

router.get("/snt/leads/export", async (_req, res) => {
  const leads = await db.select().from(sntLeadsTable).orderBy(desc(sntLeadsTable.createdAt));
  const header = "id,phone,name,email,created_at\n";
  const rows = leads
    .map((l) => `${l.id},"${l.phone}","${l.name ?? ""}","${l.email ?? ""}","${l.createdAt.toISOString()}"`)
    .join("\n");
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=snt_leads.csv");
  res.send(header + rows);
});

export default router;
