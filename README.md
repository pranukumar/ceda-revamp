# CEDA Revamp

Next.js 16 App Router project for the CEDA public portal.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_SITE_URL` to the exact deployed origin for each environment.

Example:

```env
NEXT_PUBLIC_SITE_URL=https://ceda.gov.in
```

This value is used for:
- `metadataBase` (canonical metadata)
- `/sitemap.xml`
- `/robots.txt` sitemap URL

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
npm run test:smoke
```

## Routing Notes

- Primary navigation routes are defined in `src/content/site.ts`.
- `src/app/sitemap.ts` includes nav routes and legal pages (`/privacy`, `/terms`, `/accessibility`).
- `src/app/robots.ts` points crawlers to `/sitemap.xml`.

## Compliance and Security Notes

- App-layer security headers are configured in `next.config.ts`.
- Security disclosure file is published at `/.well-known/security.txt`.
- Compliance implementation tracker: `docs/compliance/GIGW_SECURITY_CHECKLIST.md`.
