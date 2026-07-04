# Limelight Energy PS — Premium Vehicle Sourcing Website

A production-grade marketing site for Limelight Energy PS, a premium vehicle
sourcing company. Limelight doesn't hold inventory — customers describe the
vehicle they need, and the site's request form is the entry point for that
sourcing workflow.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v3 · Framer Motion ·
React Hook Form · Zod · shadcn-style UI primitives.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/app/                  routes: home, about, services, request, contact, api/request
src/components/
  layout/                 Navbar, Footer, FloatingContactButtons, BackToTop, ScrollProgress
  sections/               homepage/page sections (Hero, HowItWorks, VehicleCategories, etc.)
  forms/                  VehicleRequestForm (React Hook Form + Zod)
  shared/                 Logo, SectionHeading, RevealOnScroll, AnimatedCounter, PageHeader
  ui/                     shadcn-style primitives (button, card, input, select, sheet, form, ...)
src/lib/
  constants/              nav links, vehicle categories, FAQ, testimonials, contact info
  validations/            Zod schemas shared by the client form and the API route
  utils.ts                cn() class merge helper
src/types/                shared TypeScript types
```

## Customizing

- **Contact info**: edit `src/lib/constants/contact.ts` (phone, WhatsApp, email, hours).
- **Vehicle categories**: edit `src/lib/constants/categories.ts`. Images are hotlinked
  from `images.unsplash.com` — swap any `image` URL for your own (add new hosts to
  `next.config.ts` → `images.remotePatterns` if you change providers).
- **Colors/fonts**: edit `tailwind.config.ts` (palette) and `src/app/layout.tsx` (fonts).
- **Logo**: `src/components/shared/logo.tsx` is a placeholder SVG mark built from the
  brand palette. Replace it with the real logo file once you have one — drop it in
  `public/` and swap the `<LogoMark>` SVG for an `<Image>` tag.

## Vehicle Request Flow

`src/components/forms/vehicle-request-form.tsx` posts to `POST /api/request`
(`src/app/api/request/route.ts`), which validates the payload with Zod, applies a
honeypot spam check and a simple in-memory rate limit, and currently logs the
validated lead. To go live, wire up:

- A database (Prisma + Postgres, etc.) or CRM to persist requests — see the
  `TODO(integration)` comment in `route.ts`.
- Blob storage (e.g. Vercel Blob) to persist the uploaded reference image.
- Email/SMS notifications for the sales team.

Copy `.env.example` to `.env.local` when wiring these up.

## Testing Changes

```bash
npm run lint
npm run build
```

## Deploying to Vercel

```bash
npm i -g vercel
vercel --prod
```

Set any environment variables from `.env.example` in the Vercel dashboard once
real integrations are added — none are required for the site to run as-is.
