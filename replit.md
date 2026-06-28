# Pancha Kattu Dosa

A complete, production-ready restaurant website for **Pancha Kattu Dosa** — a South Indian restaurant in Kavuri Hills, Jubilee Hills, Hyderabad. Features lead collection, loyalty rewards, WhatsApp ordering, and an admin dashboard.

## Run & Operate

- `pnpm --filter @workspace/restaurant run dev` — run the restaurant frontend (port 18641)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/restaurant/` — React + Vite frontend
  - `src/pages/Home.tsx` — Main restaurant page (all 8 sections)
  - `src/pages/admin/` — Admin dashboard pages
  - `src/components/layout/SharedLayout.tsx` — Navbar + Footer
  - `src/components/admin/AdminLayout.tsx` — Admin sidebar layout
- `artifacts/api-server/src/routes/` — API route handlers
  - `leads.ts` — Lead collection (POST/GET/export)
  - `loyalty.ts` — Loyalty rewards (checkin, status, customers)
  - `contacts.ts` — Contact form submissions
  - `greetings.ts` — Festival WhatsApp greetings
  - `admin.ts` — Admin stats endpoint
- `lib/api-spec/openapi.yaml` — OpenAPI contract (source of truth)
- `lib/db/src/schema/` — Drizzle ORM tables (leads, loyalty_customers, contacts, greetings)

## Architecture decisions

- Single-page restaurant website with smooth scroll and sticky nav
- Admin dashboard at `/admin` route with sidebar navigation
- Lead popup triggered after 10 seconds OR 50% scroll (localStorage dedup)
- IST timezone-aware open/closed status logic
- Loyalty rewards: Bronze (5 visits = Free Dessert), Silver (10 = 10% Discount), Gold (20 = Free Meal)
- WhatsApp ordering via pre-filled wa.me deep links

## Product

**Main Website (/)**
1. Hero — Full gradient background, restaurant name, 4.3 star rating, open/closed status, WhatsApp CTA
2. About — Restaurant story, highlights, statistics
3. Menu — 38 items in 6 categories with search, filter, Best Seller & Chef Special badges
4. Gallery — 8-panel food gallery with lightbox
5. Reviews — Animated auto-rotating review slider (6 reviews)
6. Loyalty — Phone lookup for visits, points, reward level, progress bar
7. Hours & Location — Weekly schedule, Google Maps embed, directions
8. Contact — Phone, WhatsApp, and contact form
9. Lead Popup — Appears at 10s or 50% scroll, stores to DB
10. Floating WhatsApp Button — Always visible

**Admin Dashboard (/admin)**
- Overview stats (leads, loyalty members, contacts, gold members)
- Leads table with pagination + CSV export
- Loyalty customers table with level badges
- Festival WhatsApp greetings (8 festival templates, schedule/draft)

## Restaurant Info

- **Name:** Pancha Kattu Dosa
- **Rating:** 4.3 stars (Google)
- **Address:** Plot no 58, 59, Guttala Begumpet, Kavuri Hills, Jubilee Hills, Hyderabad 500081
- **Phone:** +91 97045 47536
- **Hours:** Mon-Fri 6AM-12PM, 5PM-11PM | Sat-Sun 6AM-12PM, 4PM-11PM
- **WhatsApp:** https://wa.me/919704547536
- **Maps:** https://maps.app.goo.gl/whJGAkqwJHoqd5Ar7

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Google Fonts `@import` must be the FIRST line in `index.css` (before tailwindcss imports)
- IST open/close logic is in `Home.tsx` → `getISTStatus()` — uses UTC+5:30 offset
- Lead popup won't show again after submission (localStorage key: `pkd_lead_submitted`)
- Admin routes use the same `WouterRouter` as main site — no separate auth

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
