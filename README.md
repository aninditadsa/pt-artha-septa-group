# PT Artha Septa Global Group — Corporate Ecosystem Website

A premium, production-ready corporate website built with Next.js 15, React 19, TypeScript, and Tailwind CSS, for PT Artha Septa Global Group's diversified business ecosystem.

> **Content source of truth:** All company content — name, tagline, vision, core values, business unit descriptions, sub-brands, the 45+ projects stat, strategic roadmap, testimonials, partner logos, and contact details — is sourced directly from the official company profile PDF provided by the client. The real logo (provided separately as image files) is now used in the header, footer, browser favicon, and social share image — nothing brand-related is placeholder text or generic iconography anymore.
>
> **Still open / not in the source material:**
> - No physical office address was provided — the Contact page and footer intentionally omit one rather than invent it.
> - No leadership names or bios were provided — the About page has no leadership section for the same reason.
> - No individually named project case studies exist yet — the Portfolio page shows pillar-level capability + the verified "45+ projects" stat instead of invented projects.
> - No news/blog content exists yet — the News & Insights page is a "coming soon" state.
> - 4 of the 7 strategic partner logos couldn't be identified by name from the source deck — they're shown without a label rather than a guessed name.
>
> Supply any of the above and it can be added the same way everything else was: by editing the relevant file in `lib/data/`.

## Tech stack

- **Framework:** Next.js 15 (App Router, Server Components, SSG)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with a custom design token system
- **Icons:** lucide-react
- **Fonts:** Fraunces (display serif) + Manrope (body sans), loaded via `next/font/google`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note on fonts during build:** `next/font/google` fetches font files from Google Fonts at build time, which requires normal internet access. This is fine on your machine, in CI, and on Vercel — it only fails inside network-restricted sandboxes.

## Editing content

All real content lives in `lib/data/` and `lib/site-config.ts` — page templates never contain hardcoded copy.

| File | Controls |
|---|---|
| `lib/site-config.ts` | Company name, tagline, description, email, phone, WhatsApp, website, homepage stats |
| `lib/data/units.ts` | The 6 business units, grouped into 3 pillars; sub-brands (Artha Global Investment, Galeri Rasa & Route 13) |
| `lib/data/about.ts` | Vision statement, 5 core values, Strategic Roadmap 2026–2030 |
| `lib/data/testimonials.ts` | Client testimonials (company-attributed) |
| `lib/data/partners.ts` | Strategic partner logos (`public/images/partners/`) |
| `lib/data/nav.ts` | Derives navigation automatically from `units.ts` |

### Logo & favicon

The real logo was provided as flat JPEGs (gold mark on solid black/white). I extracted a clean transparent PNG (`public/images/brand/logo-full.png`, used in the header and footer) and generated the browser favicon (`app/icon.png`), the iOS home-screen icon (`app/apple-icon.png`), and the social share image (`public/images/og-image.jpg`) from it. If you get vector source files (AI/SVG/EPS) from your designer later, regenerating these at higher fidelity is a straightforward swap.

### Partner & sub-brand logos

The partner logos and the Artha Global Investment sub-brand mark were extracted directly from the source PDF (it's an image-based Canva export with no separate logo files) and cropped into `public/images/partners/` and `public/images/brands/`. If you have higher-resolution originals, swap the files in place — the paths in `lib/data/units.ts` and `lib/data/partners.ts` stay the same.

### Adding a 7th business unit

Add a new object to the `businessUnits` array in `lib/data/units.ts` and assign it a `pillar`. It will automatically appear in navigation, the ecosystem grid, the sitemap, and get its own page at `/ecosystem/[slug]` — no template changes needed.

### Connecting the contact form

`app/api/contact/route.ts` currently logs submissions to the console. Wire it up to an email or CRM provider (e.g. [Resend](https://resend.com)) — the TODO comment in that file shows where, with the real company email already filled in.

## SEO & technical features included

- Per-page `generateMetadata` with Open Graph and Twitter Card tags (`lib/metadata.ts`)
- Auto-generated `sitemap.xml` and `robots.txt` — pulls every business unit automatically
- Schema.org JSON-LD: `Organization` (site-wide, real contact details, no fabricated address/social), per-unit business type schema, `BreadcrumbList` on every inner page
- Semantic HTML5, WCAG-conscious markup (skip-to-content link, visible focus rings, accessible labels)
- Static generation (SSG) for all business unit pages via `generateStaticParams`
- `prefers-reduced-motion` respected throughout

## Project structure

```
app/                 → Routes (App Router)
components/layout/   → Header, Footer, WhatsApp button
components/sections/ → Page-level blocks (Hero, EcosystemGrid, PartnersStrip, etc.)
components/ui/       → Small reusable pieces (Button, SectionHeading, Container...)
components/forms/    → Contact form
components/seo/      → JSON-LD component
lib/data/            → All site content (edit here)
lib/site-config.ts   → Company-wide settings
lib/metadata.ts       → SEO metadata helper
lib/schema.ts          → Schema.org builders
types/                → Shared TypeScript types
public/images/        → Extracted logo assets (partners, sub-brands)
```

---

## Deploying to Vercel

### Option A — GitHub + Vercel dashboard (recommended)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then go to [vercel.com/new](https://vercel.com/new), import the repository, and click **Deploy** — Vercel auto-detects Next.js, no configuration needed.

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel        # preview deployment
vercel --prod # production deployment
```

### Before going live:

1. Confirm `url` in `lib/site-config.ts` matches the real production domain.
2. Wire up the contact form to an email/CRM provider and add any required API keys in Vercel's **Environment Variables**.
3. Submit `https://yourdomain.com/sitemap.xml` to Google Search Console once live.
4. Add a real favicon (`app/icon.png` or `app/favicon.ico`) and an Open Graph share image.
5. Decide on the open items listed at the top of this README (address, leadership, portfolio case studies, news content, unlabeled partner logos) as real information becomes available.
