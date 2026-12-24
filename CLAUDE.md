# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 14 website showcasing DSpace consulting and development services. It's a multilingual single-page application with internationalization support for 5 languages (pl, en, de, fr, uk). Czech, Slovak, Latvian, Spanish and Portuguese were removed; middleware.ts redirects their old URLs (301) to English.

**Tech Stack:**
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (New York style)
- React Hook Form with Zod validation
- Vercel Analytics

## Common Commands

```bash
# Development
npm run dev          # Start development server (default: http://localhost:3000)

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint (note: errors ignored during builds per next.config.mjs)
```

## Architecture

### Internationalization System

The project uses a **custom i18n implementation** (not next-intl or next-i18next):

- **Translation storage**: All translations in `/lib/translations.ts` as a nested object structure
- **Language detection**: Automatic browser language detection via `LanguageContext`
- **State management**: Client-side React Context (`/lib/language-context.tsx`) with localStorage persistence
- **Language switching**: `LanguageSwitcher` component allows manual language selection

**How to add a new language:**
1. Add language code to the `langMap` in `/lib/language-context.tsx`
2. Add complete translation object to `/lib/translations.ts` following existing structure
3. Update metadata `alternateLocale` in `/app/layout.tsx`

### Component Structure

**Page-level components** (in `/components/`)
- All major sections are separate components imported into `/app/page.tsx`
- Each component uses `useLanguage()` hook to access translations
- Components follow pattern: `{Section}Section.tsx` (e.g., `hero-section.tsx`, `services-section.tsx`)

**UI components** (in `/components/ui/`)
- shadcn/ui components (button, card, etc.)
- Installed via shadcn CLI, customized for project needs
- Path alias: `@/components/ui`

### Path Aliases

Defined in `tsconfig.json`:
- `@/*` → root directory (e.g., `@/components`, `@/lib`)

### Styling

- **Global styles**: `/app/globals.css` (also symlinked from `/styles/globals.css`)
- **Tailwind config**: Uses Tailwind CSS v4 with PostCSS
- **CSS variables**: Defined in globals.css for theming
- **Component styling**: Tailwind utility classes with `cn()` helper from `/lib/utils.ts`

## Offer and estimate stay in sync (always)

The pricing page with its calculator (`/cennik`, prices in `app/[lang]/cennik/pricing.ts`) and the
implementation questionnaire (`/kwestionariusz`, `app/[lang]/kwestionariusz/`) describe the same
offer. **Always change them together**:

- A new, renamed or removed calculator item (add-on, migration, care level) needs a matching question
  or answer in the questionnaire (`schema.ts`, `content.ts`), and the other way round.
- `app/[lang]/kwestionariusz/calculator-link.ts` maps questionnaire answers to the calculator's scope
  (the "Open the calculator" button at the budget question passes it in the URL, read by
  `selectionFromQuery` in `pricing.ts`). Update the map with every such change; its ids are typed
  from `pricing.ts`, so a renamed calculator id breaks the build.
- An answer that the calculator cannot price yet (today: POL-on/PBN data) is listed at the top of
  `calculator-link.ts`.

## Build Configuration

**Important**: The project has **relaxed build constraints** in `next.config.mjs`:
- `eslint.ignoreDuringBuilds: true`
- `typescript.ignoreBuildErrors: true`
- `images.unoptimized: true`

This means TypeScript and ESLint errors won't block builds, but you should still fix them for code quality.

## Analytics

**Vercel Analytics**, imported in `/app/[lang]/layout.tsx`.

## SEO Configuration

- **Metadata**: titles and descriptions per page and language in `lib/seo.ts` (canonical, hreflang, Open Graph).
- **Structured data**: `lib/structured-data.ts` builds one JSON-LD `@graph` per page (Organization +
  ProfessionalService, Person, WebSite with the site name `SITE_NAME` from `lib/i18n.ts`, WebPage,
  BreadcrumbList), rendered by `components/structured-data.tsx` in each page's layout. Page-specific nodes
  come from the layouts: prices from `pricing.ts` as an OfferCatalog (`/cennik`), known issues as FAQPage
  (`/problemy`), dspace-iplweb as SoftwareApplication (`/pobierz`), the Scholar checks as WebApplication.
  A new page needs a `PageId` in `lib/seo.ts`, a breadcrumb label in `CRUMB` and `<StructuredData>` in its layout.
- **Service pages** (`/wsparcie`, `/aktualizacja-dspace`, `/repozytorium-danych-badawczych`): Polish only, one
  `content.ts` each, rendered by `components/topic-page.tsx`. Prices come from `pricing.ts`; the plan table on
  `/wsparcie` repeats the care plans of `cennik/content.ts`, so change them together. The version tables
  (supported DSpace lines, DSpace-CRIS) need an update after each DSpace release.
- **Links for crawlers**: the menu's dropdowns are always in the HTML (hidden when closed) and the footer
  lists every menu item, so every page links to every other. Keep new pages in `GROUPS` (`site-nav.tsx`).
- **Sitemap**: `app/sitemap.ts`, from `PAGE_PATH`/`PAGE_LANGUAGES`.

## Deployment Notes

- Target platform: Vercel (based on analytics and config)
- Static export not enabled (uses server features like Suspense)
- Domain: `dspace.iplweb.pl`

## Adding New Translations

When adding content that needs translation:
1. Add the English version to `/lib/translations.ts` under `en` object
2. Add corresponding translations to ALL language objects (pl, en, de, fr, uk)
3. Use the `useLanguage()` hook in components: `const { language } = useLanguage()`
4. Access via: `translations[language].section.key`

## Custom events (Vercel Web Analytics)

`components/site-events.tsx` (identical copies in web-page-bpp, web-page-iplweb, web-page-dspace and
web-page-ai) counts clicks on booking, e-mail, phone, file and GitHub links on every page by itself.
For a new tool or form add `data-event="Name"` to a button or `data-event-used="Name"` to its
container; use `trackEvent` only where there is no click to catch. Never send what the visitor typed
or chose. Results: Vercel, project, Analytics, panel "Events".
