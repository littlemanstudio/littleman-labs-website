@AGENTS.md

# Littleman Labs website

Deployed to littlemanlabs.com from this repo (littlemanstudio/littleman-labs-website) via Vercel (`vercel.json` must keep `"framework": "nextjs"`).

Since 2026-11-30 the site is ONE white landing page (Next.js 16 App Router, plain CSS) plus the privacy and terms pages. The old dark "glass" build (3D statue, services, work, about, contact, guides) was removed; its old URLs redirect permanently to the landing page (see `next.config.ts`) and the code is in git history.

- Spanish at `/`, English at `/en` (route groups `(es)` and `(en)`, each with its own root layout). Legal pages at `/privacy` and `/terms` (and `/en/...`).
- Landing page: `src/components/landing/` (`Landing.tsx` server page, `LandingClient.tsx` header, reel, form, sticky bar, `landing.css`). All landing copy in `src/lib/landing.ts` (Spanish uses "usted", no prices, no invented stats). Legal text in `src/lib/legal.ts`.
- SEO in `src/lib/seo.ts`, contact details and the optional booking link in `src/lib/site.ts` (`SITE.booking`: paste a Cal.com or Google appointment link and every Book button opens it; `SITE.gbp`: Google Business Profile link, flows into the schema). `public/llms.txt` summarises the business for AI engines.
- Update `LASTMOD` in `src/lib/seo.ts` by hand when page content changes.
- Booking form: three questions, FormSubmit to info@littlemanlabs.com, sends UTM tags and (only after cookie consent) the Meta `_fbc`/`_fbp` cookies, and fires the Meta Lead event. Meta Pixel loads only after Accept (`CookieConsent.tsx`).
- Build gotcha: the first `npm run build` stops on a Next.js security-advisory notice; running it again completes. Kill any old `next start` on the same port before taking screenshots, or the CSS 500s.
