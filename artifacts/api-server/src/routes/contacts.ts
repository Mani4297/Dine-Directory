import { Router } from "express";
import { db, contactsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { name, phone, email, message } = parsed.data;
  const [contact] = await db
    .insert(contactsTable)
    .values({ name, phone, email: email ?? null, message })
    .returning();
  res.status(201).json({
    ...contact,
    createdAt: contact.createdAt.toISOString(),
  });
});

export default router;
