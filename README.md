# KAPICOM Digital Partners — Premium Agency Website

A multi-page website for KAPICOM Digital Partners, built with Next.js and a visual identity based on the supplied KAPICOM brand board.

## Stack
- Next.js 15 App Router
- React 19 + TypeScript
- Tailwind CSS 3
- Lucide React
- Manrope via `next/font/google`

## Routes
- `/` — Homepage
- `/services` — Capabilities overview
- `/services/build` — Build service detail
- `/services/manage` — Manage service detail
- `/services/grow` — Grow service detail
- `/services/support` — Support service detail
- `/work` — Solutions / portfolio
- `/about` — About
- `/contact` — Contact form
- `/insights` — Insights landing page

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Cloudflare Workers Static Assets

This project builds to a static Next.js export in `out/`. `wrangler.jsonc` points Cloudflare Workers Static Assets at that directory, so the site deploys without the OpenNext adapter.

For a Workers Builds project connected to this repository, use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Run both commands from the repository root.

Do not enable Cloudflare's automatic Next.js/OpenNext adapter for this static export. Wrangler uses `wrangler.jsonc` to publish `out/` directly. The contact form uses a `mailto:` link and opens the visitor's email app; it does not store submissions on the site.

Set `NEXT_PUBLIC_SITE_URL` to the canonical public origin before building. The default is the current Cloudflare Workers URL; set the variable to the custom domain when one is configured. This value is used for canonical metadata, the sitemap, robots.txt and structured data.

## Design system
- Deep evergreen: `#102F32`
- Secondary evergreen: `#183556`
- Teal: `#176B68`
- Muted mint: `#A9D3C9`
- Soft mist: `#E8F0ED`
- Warm off-white: `#F5F7F4`
- Main text: `#183556`

The palette follows the supplied KAPICOM identity board. Manrope is used as a clean, modern sans-serif.

## Interactions
- Transparent glass header at the top; darker solid header after scrolling.
- Responsive mobile navigation.
- Custom two-part cursor: immediate centre dot and eased outer ring, based on the supplied cursor approach. Disabled for touch devices.
- Service detail routes generated from shared data.
- Contact form validates required fields and prepares an email draft using `mailto:`.

## Before production
1. Set `NEXT_PUBLIC_SITE_URL` to the canonical production domain before building.
2. Replace the externally hosted hero photography with an approved local asset when available.
3. Confirm project descriptions, testimonial names and quotes are approved for publication. Do not add unverified outcomes or ratings.
4. Update the contact email in `components/site-footer.tsx` and `components/contact-form.tsx` when a business address is ready.
5. Connect the contact form to a backend or form service if you want submissions without the visitor's email app.
6. Add privacy policy, terms and cookie consent if required for your markets.
