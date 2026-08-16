# 07 — School (Hawthorne Academy)

Warm, academically serious private K-12 school demo site: three academic
divisions, faculty profiles, and an admissions inquiry flow. Part of the
11-site agency portfolio. See `../00-docs/07-school.md` for the planning
document and non-functional checklist report.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Radix UI Dialog for mobile navigation
- `next/image` with picsum.photos placeholder imagery (deterministic seeds)
- Lora + Karla via `next/font`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (typecheck + lint + compile)
```

## Structure

- `src/app` — routes (`/`, `/academics`, `/faculty`, `/admissions`, `/contact`)
  plus `sitemap.ts`, `robots.ts`, 404/error pages
- `src/components` — header, footer, hero, division cards, faculty cards, forms
- `src/lib` — `divisions.ts`, `faculty.ts` catalogs plus site/images/validate
  helpers (shared pattern)
- Admissions, contact and newsletter Server Actions validate, sanitize,
  honeypot, and rate-limit (admissions form).

## Deployment

Target: Vercel. Update `SITE.url` in `src/lib/site.ts` to the production domain
before deploying (used by metadata, sitemap, robots, and JSON-LD).
