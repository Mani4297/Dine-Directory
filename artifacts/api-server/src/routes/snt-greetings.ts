import { Router } from "express";
import { db, sntGreetingsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { SntScheduleGreetingBody } from "@workspace/api-zod";

const router = Router();

const SNT_FESTIVAL_TEMPLATES = [
  {
    id: "diwali",
    name: "Diwali",
    emoji: "🪔",
    message:
      "🪔 Wishing you a sparkling Diwali from Sri Nithya Tiffins! Visit us this festive season for a warm South Indian breakfast. Special Diwali combo available all week! 🙏",
  },
  {
    id: "sankranti",
    name: "Sankranti",
    emoji: "🪁",
    message:
      "🪁 Happy Makar Sankranti! May this harvest festival fill your life with sweetness. Come celebrate with our special Sankranti tiffin platter at Sri Nithya Tiffins! 🌾",
  },
  {
    id: "ugadi",
    name: "Ugadi",
    emoji: "🌸",
    message:
      "🌸 Ugadi Subhakankshalu! Sri Nithya Tiffins wishes you a blessed Telugu New Year. Enjoy our special Ugadi breakfast — fresh, authentic, and made with love. 🙏",
  },
  {
    id: "holi",
    name: "Holi",
    emoji: "🎨",
    message:
      "🎨 Happy Holi! Come celebrate the festival of colours with Sri Nithya Tiffins' famous filter coffee and crispy dosas. Wishing you a colourful and joyful Holi! 🌈",
  },
  {
    id: "onam",
    name: "Onam",
    emoji: "🌺",
    message:
      "🌺 Happy Onam! May Mahabali's blessings fill your home with joy. Sri Nithya Tiffins wishes you a wonderful Onam — come enjoy a hearty South Indian breakfast! 🙏",
  },
  {
    id: "ganesh",
    name: "Ganesh Chaturthi",
    emoji: "🐘",
    message:
      "🐘 Ganesh Chaturthi Subhakankshalu! May Lord Ganesha remove all obstacles from your path. Visit Sri Nithya Tiffins for a blessed festival meal! 🙏",
  },
];

function fmt(g: typeof sntGreetingsTable.$inferSelect) {
  return {
    ...g,
    scheduledAt: g.scheduledAt ? g.scheduledAt.toISOString() : null,
    createdAt: g.createdAt.toISOString(),
  };
}

router.get("/snt/greetings/templates", (_req, res) => {
  res.json(SNT_FESTIVAL_TEMPLATES);
});

router.get("/snt/greetings", async (_req, res) => {
  const greetings = await db.select().from(sntGreetingsTable).orderBy(desc(sntGreetingsTable.createdAt));
  res.json(greetings.map(fmt));
});

router.post("/snt/greetings", async (req, res) => {
  const parsed = SntScheduleGreetingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { festival, message, scheduledAt } = parsed.data;
  const [greeting] = await db
    .insert(sntGreetingsTable)
    .values({
      festival,
      message,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      status: scheduledAt ? "scheduled" : "pending",
    })
    .returning();
  res.status(201).json(fmt(greeting));
});

export default router;
