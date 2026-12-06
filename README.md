# AndroidWebDev — Step 1 Foundation

Production Next.js App Router foundation for `androidwebdev.com` hosted on Cloudflare Workers (`@opennextjs/cloudflare`), with Sanity CMS On-Demand ISR and Cloudflare Turnstile lead capture.

## Architecture Highlights
- **Frontend:** Next.js App Router, React Server Components by default, TypeScript (`strict: true`), Tailwind CSS, Radix UI primitives, and desktop-only `LazyMotion` (`domAnimation`).
- **CMS:** Sanity.io (`next-sanity` + GROQ) with embedded `/studio` and HMAC-verified `/api/revalidate` (`revalidateTag`). Falls back cleanly to typed local content until Sanity environment variables are configured.
- **Security:** Strict CSP, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS, rate-limited `/api/leads`, and Cloudflare Turnstile verification.
- **CI/CD:** GitHub Actions runs `tsc --noEmit`, `eslint`, `next build`, and Lighthouse CI (`lighthouserc.json`).

## Local Development
```bash
cp .env.example .env.local
npm install
npm run dev
```

## Quality Gates
```bash
npm run typecheck
npm run lint
npm run build
```

## Cloudflare Deployment
```bash
npm run cf:deploy
```
