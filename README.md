# Ankaa Education website

The official website of Ankaa Education: Home, About Us, Ankaa IELTS, Ankaa LPDP and Contact.
Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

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

The build downloads Manrope and Inter from Google Fonts and then self-hosts them.

## Contact details

Set these in `.env.local`, or in your host's environment settings. **Rebuild after any change.**

| Variable | Example | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.example.com` | Required for production. Used in canonical URLs, sitemap and link previews |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `6281234567890` | International format, digits only |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@example.com` | |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | `example` | Without the @ |
| `NEXT_PUBLIC_BUSINESS_LOCATION` | `Jakarta, Indonesia` | Optional |
| `CONTACT_WEBHOOK_URL` | `https://…` | Optional and private. See below |

Blank details appear as "Available soon".

### How the contact form delivers messages

1. **`CONTACT_WEBHOOK_URL` is set:** the form posts to `/api/contact`, which forwards the inquiry as JSON
   (`name`, `email`, `whatsapp`, `program`, `message`). Success is shown only if that service accepts it.
   If it fails, the visitor is told so and offered WhatsApp when a number is set.
   The route has no rate limiting, so use a service with spam protection or add limits at your host.
2. **Only the WhatsApp number is set:** the form opens WhatsApp with the message filled in and says that
   the visitor still has to press send.
3. **Neither is set:** the form says that online inquiries are not open yet.

## Update content

| What | Where |
| --- | --- |
| Prices, durations, curriculum | `src/data/programs.ts` |
| Core values, symbol meanings, mission | `src/data/content.ts` |
| Tagline, description, menu links | `src/data/site.ts` |
| Photographs and credits | `src/data/photos.ts` |
| Page text and search metadata | `src/app/<page>/page.tsx` |
| Colors, type sizes, spacing | `src/app/globals.css` |

Prices are whole rupiah: write `449_000`. Use `null` for an IELTS service to show "Contact for pricing".

## Brand assets

The files in `public/brand` were cut from the supplied raster artwork; the symbol was not redrawn.

- `ankaa-logo.png`: lockup for ivory and white backgrounds.
- `ankaa-logo-on-navy.png`: the same lockup with a white wordmark, as on the brand mockups.
- `ankaa-star.png`: the symbol alone.

**Placeholder for the vector master:** the brand guideline calls for an approved vector logo. When it is
ready, replace these files and update the imports in `src/components/logo.tsx` and
`src/components/brand-symbol.tsx`. Also replace `src/app/icon.png`, `src/app/apple-icon.png` and
`public/og.jpg`, the 1200 × 630 link preview image.

## Photography

The photographs are Creative Commons Attribution 2.0 works from the Open Images dataset, credited at
`/photo-credits`. Keep that page while they are in use. To use your own, add files to `public/images` and
edit `src/data/photos.ts`. Images at least 2000 px wide will look sharper on large screens.

## Deploy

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
