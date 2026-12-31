# Ankaa Education website

The official website of Ankaa Education: Home, IELTS Academy, LPDP Preparation
Program, About Us and Registration, in Indonesian (default) and English.
Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

The class portal for enrolled students (diagnostic test, later the LMS) is a separate app in [`kelas/`](kelas/README.md).

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Open http://localhost:3000.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |

The build downloads Plus Jakarta Sans from Google Fonts and then self-hosts it.

## Languages and routes

Indonesian pages have no prefix (`/ielts`); English pages start with `/en` (`/en/ielts`). Both come from
`src/app/[lang]`, and `next.config.ts` maps the unprefixed addresses. Each page keeps its text in a `copy`
object with an `id` and an `en` part, so edit both together.

## Visitor flow

Home (choose a goal) → IELTS or LPDP page (compare prices) → choose a class → `/contact` with the program and
class already selected → WhatsApp. Visitors who do not know their level start with the diagnostic test.
Any class can be linked directly: `/contact?program=ielts-intensive&class=online-group`.

## Contact details and settings

WhatsApp, email, Instagram and TikTok are in `src/data/site.ts`. When the WhatsApp number changes, update both
`whatsapp` (digits only) and `whatsappLabel`.

Set these in `.env.local`, or in your host's environment settings. **Rebuild after any change.**

| Variable | Example | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.example.com` | Required for production, except on Netlify. Used in canonical URLs, sitemap and link previews |
| `CONTACT_WEBHOOK_URL` | `https://…` | Optional and private. See below |

### How the contact form delivers messages

1. **`CONTACT_WEBHOOK_URL` is set:** the form posts to `/api/contact`, which forwards the inquiry as JSON
   (`name`, `whatsapp`, `email`, `program`, `class`, `message`, and a readable `choice` with the price). Success is shown only if that service accepts it.
   If it fails, the visitor is told so and offered WhatsApp.
   The route has no rate limiting, so use a service with spam protection or add limits at your host.
2. **It is not set (current setup):** the form opens WhatsApp with the message filled in and says that the
   visitor still has to press send.

## Update content

| What | Where |
| --- | --- |
| Prices, durations, curriculum | `src/data/programs.ts` |
| Learning steps, values, symbol meanings, FAQ | `src/data/content.ts` |
| Contact details, founder, tagline, program links | `src/data/site.ts` |
| Sample test report on the IELTS page | `src/components/sample-report.tsx` and `public/contoh-laporan-ielts.pdf` (the PDF also contains prices) |
| Founder message on About Us | `src/components/founder-message.tsx`, photo in `public/images/founder.jpg` |
| Photographs and credits | `src/data/photos.ts` |
| Page text and search metadata | `src/app/[lang]/<page>/page.tsx` |
| Colors, type sizes, spacing | `src/app/globals.css` (see `DESIGN.md`) |

Prices are whole rupiah: write `449_000`. A changed price updates the tables, "from" prices and the
registration form together. Prices quoted in search descriptions sit in each page's `generateMetadata`.

## Brand assets

The files in `public/brand` were cut from the supplied raster artwork; the symbol was not redrawn.

- `ankaa-logo.png`: lockup for light backgrounds.
- `ankaa-logo-on-navy.png`: the same lockup with a white wordmark, as on the brand mockups.
- `ankaa-star.png`: the symbol alone.

**Placeholder for the vector master:** the brand guideline calls for an approved vector logo. When it is
ready, replace these files and update the imports in `src/components/logo.tsx` and
`src/components/sections.tsx`. Also replace `src/app/icon.png`, `src/app/apple-icon.png` and
`public/og.jpg`, the 1200 × 630 link preview image.

## Photography

The photographs are Creative Commons Attribution 2.0 works from the Open Images dataset, credited at
`/photo-credits`. Keep that page while they are in use. To use your own, add files to `public/images` and
edit `src/data/photos.ts`. Images at least 2000 px wide will look sharper on large screens.

## Deploy

**Netlify:** import the repository and deploy. `netlify.toml` holds the build settings, and the site uses the address
set in Netlify, including a custom domain after the next deploy. No environment variables are needed.

**Vercel:** import the repository, add the environment variables, and deploy. No extra settings are needed.

**Any Node.js host:** set the environment variables, then run:

```bash
npm ci
```

```bash
npm run build
```

```bash
npm start
```
