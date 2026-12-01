# Sarva Infotech — Website

A premium, warm-neutral Next.js website for Sarva Infotech, built around an editorial visual identity and a founder-led software studio story.

## Stack

- Next.js App Router + TypeScript
- React 19
- Framer Motion for restrained motion
- CSS design system with responsive layouts
- Zod validation for contact enquiries
- Resend API for email delivery

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Before production

1. Choose the final domain and set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS URL.
2. Configure a Resend account, verify the sending domain, and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`.
3. Confirm that `CONTACT_TO_EMAIL` is `aryanchheda18@gmail.com`.
4. Deploy to Vercel or another Node.js hosting provider.
5. Add the production domain to Google Search Console and submit `/sitemap.xml`.
6. Replace the conceptual restaurant POS preview and product capability copy with the exact features, availability, screenshots, pricing and release status that are true for your product.
7. Add real founder photographs and only approved portfolio/client work when available.
8. Test the contact form, WhatsApp links, mobile navigation, metadata, redirects and all production URLs.

## Contact form delivery

The form sends enquiries through the Resend REST API. The API validates and limits requests, checks the request origin, and includes a honeypot field.

For multi-instance/serverless production, configure Upstash Redis using `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Without it, the included in-memory limiter is only a best-effort fallback and is not shared between instances. Keep all secrets in hosting environment variables; never expose them with a `NEXT_PUBLIC_` prefix.

## SEO and discovery

- Metadata and canonical URL in `app/layout.tsx`
- Open Graph and Twitter metadata
- `app/robots.ts` → `/robots.txt`
- `app/sitemap.ts` → `/sitemap.xml`
- `app/manifest.ts` → `/manifest.webmanifest`
- SVG favicon and social preview
- Organization structured data

## Security notes

The project includes security response headers, request-origin checking, server-side validation, a honeypot, and rate limiting. These are baseline protections, not a substitute for a production security review. Review CSP, hosting-level WAF/bot protection, logging/monitoring, backups and privacy/legal requirements before launch. HSTS is enabled; only deploy behind HTTPS.

## Important product-content note

The POS page currently describes a product direction and uses a conceptual interface preview. Do not describe any capability as released, available, integrated or guaranteed until it has been verified in the actual product. Update the copy to match the real product before publishing.
