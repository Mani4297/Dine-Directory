import { Router } from "express";
import { db, greetingsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { ScheduleGreetingBody } from "@workspace/api-zod";

const router = Router();

const FESTIVAL_TEMPLATES = [
  {
    id: "diwali",
    name: "Diwali",
    emoji: "🪔",
    message:
      "Wishing you a very Happy Diwali! May this festival of lights bring joy, prosperity, and lots of delicious food to your home. Visit Pancha Kattu Dosa for special Diwali thali offers!",
  },
  {
    id: "sankranti",
    name: "Sankranti",
    emoji: "🪁",
    message:
      "Happy Sankranti! May the harvest festival bring you warmth and happiness. Celebrate with our special Pongal and traditional South Indian sweets at Pancha Kattu Dosa!",
  },
  {
    id: "ugadi",
    name: "Ugadi",
    emoji: "🌺",
    message:
      "Ugadi Subhakankshalu! Wishing you a wonderful Telugu New Year filled with joy and good food. Enjoy special Ugadi offers at Pancha Kattu Dosa!",
  },
  {
    id: "dussehra",
    name: "Dussehra",
    emoji: "🏹",
    message:
      "Happy Dussehra! May good always triumph over evil in your life. Celebrate with family at Pancha Kattu Dosa and enjoy special festive discounts!",
  },
  {
    id: "christmas",
    name: "Christmas",
    emoji: "🎄",
    message:
      "Merry Christmas! Wishing you warmth, joy, and delicious food this holiday season. Join us at Pancha Kattu Dosa for festive celebrations!",
  },
  {
    id: "new_year",
    name: "New Year",
    emoji: "🎊",
    message:
      "Happy New Year! May the new year bring you endless happiness and great meals. Start the year with authentic South Indian flavors at Pancha Kattu Dosa!",
  },
  {
    id: "independence_day",
    name: "Independence Day",
    emoji: "🇮🇳",
    message:
      "Happy Independence Day! Jai Hind! Celebrate our freedom with authentic Indian food. Enjoy special Independence Day offers at Pancha Kattu Dosa!",
  },
  {
    id: "custom",
    name: "Custom Festival",
    emoji: "🎉",
    message: "Sending warm festival greetings from Pancha Kattu Dosa family to yours. Thank you for your continued love and support!",
  },
];

function formatGreeting(g: typeof greetingsTable.$inferSelect) {
  return {
    ...g,
    scheduledAt: g.scheduledAt ? g.scheduledAt.toISOString() : null,
    createdAt: g.createdAt.toISOString(),
  };
}

router.get("/greetings/templates", (_req, res) => {
  res.json(FESTIVAL_TEMPLATES);
});

router.get("/greetings", async (_req, res) => {
  const greetings = await db.select().from(greetingsTable).orderBy(desc(greetingsTable.createdAt));
  res.json(greetings.map(formatGreeting));
});

router.post("/greetings", async (req, res) => {
  const parsed = ScheduleGreetingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { festival, message, scheduledAt } = parsed.data;
  const [greeting] = await db
    .insert(greetingsTable)
    .values({
      festival,
      message,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      sentCount: 0,
      status: scheduledAt ? "scheduled" : "pending",
    })
    .returning();
  res.status(201).json(formatGreeting(greeting));
});

export default router;
