# Ready for What's Next — The Next Chapter Project

> **Concept campaign microsite — not an official Alcatel website.**
> Built for a marketing case competition. Search engines are blocked (`noindex,nofollow`) while `site.indexable = false`.

A discovery and trust microsite for the next Alcatel series (Model 1–5), launching January 2027. Amazon is the only online store, so there is **no cart, checkout, login or payment** here.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · Radix UI primitives (Accordion, Dialog/Sheet, Tabs, RadioGroup, Progress) · lucide-react · Vitest.
Fonts: Fraunces (display), Manrope (UI), Noto Sans Devanagari (Hindi), via `next/font` with `display: swap`.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Phone Finder logic tests
npm run build      # static site in ./out (host anywhere)
npm run preview    # serve ./out
```

## Structure

| Path | What |
|---|---|
| `src/config/site.ts` | Campaign copy, feature flags, Amazon links, offers, support contacts, socials |
| `src/config/models.ts` | The five models: prices, bands, copy, optional images |
| `src/config/content.ts` | Story tiles, video URLs, illustration image slots |
| `src/config/faq.ts` | FAQ (English + Hindi) |
| `src/i18n/en.ts`, `hi.ts` | UI dictionaries (Hindi: **review by a native speaker before publishing**) |
| `src/lib/finder.ts` | Pure Phone Finder logic (+ `finder.test.ts`) |
| `src/lib/amazon.ts` | Amazon URL resolution (never fabricates links) |
| `src/components/{layout,sections,ui,finder,phone}` | Components |
| `src/views/` | Page components (Home, ModelDetail, Support, Legal, NotFound). The brief calls this folder `src/pages`, but Next.js reserves that name. |
| `src/app/` | Routes: `/`, `/models/model-1…5/`, `/support/`, `/legal/{privacy,terms,accessibility}/`, 404 |
| `src/styles/tokens.css` | Brand colour tokens |

## Replace before launch

Every empty value falls back to a labelled state ("To be announced", "Available at launch", or an explanatory dialog). The site never shows a dead link or invented data.

| Setting | Where | Empty behaviour |
|---|---|---|
| Alcatel logo | `src/assets/brand/alcatel-logo.(svg\|png\|webp\|jpeg)` (current: `alcatel-logo.jpeg`); optional reversed version: `alcatel-logo-reversed.*` | Text placeholder + console warning |
| Headline, core message, supporting line, promise | `site.campaign` | — |
| Launch phase | `site.launchPhase` = `prelaunch` \| `launch` \| `live` | Default `prelaunch` → "Notify me on Amazon" |
| Launch event | `site.launchEvent` `{ date, city, livestreamUrl }` | Hidden |
| Prices / bands | `models.ts` → `startingAt`, `band` | — |
| Official renders | `models.ts` → `image` (+ `imageWidth/Height`) | Conceptual SVG render |
| Amazon store, Brand Store, notify, per-model URLs, UTM | `amazon` in `site.ts` | AmazonDialog explaining the link comes at launch |
| Launch offers | `offers` in `site.ts` | "To be announced" |
| Support phone / email / WhatsApp | `support` in `site.ts` | "Available at launch" (no link) |
| Service-centre locator | `support.serviceLocatorUrl` (PIN appended) | Inline "will be connected at launch" notice |
| Social channels | `social` in `site.ts` | "Our social channels will be shared at launch" |
| Story tiles / video URLs / posters | `content.ts` | "Coming at launch" badge, not clickable |
| Lifestyle illustration slots | `imageSlots` in `content.ts` | Illustrated SVG scenes |
| Capacity stat | `site.showCapacity` | — |
| Indexing | `site.indexable` | `false` → noindex, nofollow |
| Canonical domain, OG image | `site.url`, `site.ogImage` (add `public/og-image.png`) | — |
| Legal pages | `src/views/Legal.tsx` | "To be provided by the brand owner before launch" |

## Content guardrails (built in)

- No specifications are invented; spec areas say they will be published on Amazon at launch.
- NXTPAPER (always one word, in capitals) appears only with Model 5, using the approved description, with "Models 1–4 use a standard display." nearby.
- No other brands, no superlatives, no reviews, ratings or testimonials, and no invented offers or contacts.
- Creator tiles carry a visible `#collab` badge.
- The `trackEvent()` stub only logs to `console.debug`; there is no real analytics.
