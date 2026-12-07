# The Software Lab

The Software Lab is a Dehradun-based software engineering and digital growth company serving institutions and businesses across India.

The site is being migrated from a Vite single-page React app to Next.js App Router, TypeScript and Tailwind CSS. The legacy implementation remains in `src/` as a reference while route content is moved into `app/`.

## Run locally

**Prerequisites:** Node.js 20+

```bash
pnpm install
pnpm dev
```

The app serves at `http://localhost:3000`.

```bash
pnpm build   # production build
pnpm start   # serve the production build
pnpm lint    # TypeScript check
```

## App Router layout

- `app/layout.tsx` — global layout, navigation, footer and business schema
- `app/page.tsx` — homepage
- `app/sitemap.ts` and `app/robots.ts` — generated search-crawler endpoints
- `app/services/`, `app/industries/`, `app/solutions/` — service and sector routes
- `app/case-studies/[project-name]/` — statically generated project case studies
- `components/` — shared page templates, navigation, FAQ, process, CTA and JSON-LD components
- `lib/seo-config.ts` — canonical host, page metadata and sitemap route data
- `lib/service-content.ts` and `lib/industry-solution-content.ts` — structured page content
- `lib/case-studies.ts` — published portfolio details used by case studies and the sitemap
- `src/` — original Vite implementation retained as a migration reference

The sitemap's blog slugs are registered in `lib/seo-config.ts`; keep them aligned with published blog content. Case-study URLs are generated from `lib/case-studies.ts`. Legacy combined service and industry URLs permanently redirect through `next.config.ts`.

## Business details

Public business details are used in the footer and structured data. Update the address and contact information in `components/Footer.tsx`, `components/JsonLd.tsx` and `components/FloatingAuditCta.tsx` together if they change.
