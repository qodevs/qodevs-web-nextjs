# QODEVS website

Marketing site for QODEVS (medical software engineering, BSI TR-03161, DiGA/DiPA). Built with Next.js (App Router), Tailwind CSS 4 and Framer Motion. Read `AGENTS.md` first: this Next.js version differs from older releases, so check `node_modules/next/dist/docs/` before changing framework-level code.

## Develop

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
npm run lint && npx tsc --noEmit && npm run build
```

## Structure

- `src/app/[lang]/…` — all pages, localized under `/en` and `/de`. Unknown paths hit `[...slug]` and render the localized 404.
- `src/dictionaries/{en,de}.json` — all copy. Keep both files in sync (same keys).
- `src/proxy.ts` — redirects `/` to a locale (cookie `NEXT_LOCALE`, then `Accept-Language`).
- `src/app/api/contact/route.ts` — contact form via Resend; honeypot, origin check and a best-effort per-IP rate limit.
- `src/lib/page-metadata.ts` — per-page localized metadata. New pages also go into `src/app/sitemap.ts`.
- `next.config.ts` — security headers incl. CSP. If you add a third-party script, extend the CSP there.
- `public/.well-known/security.txt` — vulnerability disclosure contact (renew the `Expires` date yearly).

## Environment variables

See `.env.example`. Set them in Vercel under Project Settings → Environment Variables:
`CONTACT_FORM_ENABLED`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `BOOKING_CAL_LINK`, optional `BOOKING_CAL_ORIGIN`, `NEXT_PUBLIC_GA_ID`.

## Legal content

Imprint, privacy policy, terms and regulatory disclosure live in the dictionaries. Do not claim certifications (ISO 13485, ISO 27001, BSI) the company does not hold; see `regulatory` in the dictionaries for the current wording.
