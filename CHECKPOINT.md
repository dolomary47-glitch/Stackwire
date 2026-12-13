# Stackwire Checkpoint

## Status
- **Check**: `npm run check` — 0 errors, 0 warnings, 0 hints (59 files)
- **Build**: `npm run build` — 36 pages, 2 RSS feeds, 16 OG images, clean
- **Routes verified (dev + build)**: `/`, `/news`, `/news?category=*`, `/fr/*`, `/about`, `/topics/*`, story pages EN/FR, `/rss.xml`, `/fr/rss.xml`, `/search-index.json`, `/sitemap.xml`, `/robots.txt`, OG PNGs — all 200
- **Browser verified**: news index filter tabs (in-place filtering + `?category=` pushState + popstate), sort select, `j`/`k`/`o`/`/` keyboard shortcuts, search dialog opens via `/`

## Completed Work
- Repaired corrupted `StoryCard.astro` and `CoverFallback.astro` (were written as broken JSX-style files) — both rewritten as proper Astro components
- Rebuilt i18n (`src/i18n/ui.ts`): removed French strings accidentally placed in `en`, added all missing keys for both locales (`footer.*`, `topics.*`, `news.*`, `theme.*`, `language.*`, `home.howItWorks*`, newsletter copy, `about.privacyTitle`)
- Fixed `stories.ts`: `data.body` → `story.body`; added `whatHappened()`/`whatToWatch()` section helpers
- New `src/views/NewsPage.astro` + thin `pages/news.astro` / `pages/fr/news.astro` wrappers: featured card, category filter tabs, sort select, live region, empty state. NOTE: static output means query params can't filter server-side — tabs are links enhanced by JS for in-place filtering; without JS all stories show (graceful degradation)
- Story covers: 5 photos in `public/Images/` assigned via `cover`/`coverAlt` frontmatter (EN+FR); `hiring-for-judgment` and `type-system-documentation` still use the generative `CoverFallback` node cover. Covers render on cards, news index, and story pages
- Audit motion items: card spotlight hover (`--mx/--my` radial gradient), scroll rail (`.page-rail` fixed left gutter, `scroll(root)`-driven fill + packet head, `data-node` dots on sections — desktop ≥80rem, reduced-motion/static fallback), `j`/`k`/`o`/`/` keyboard shortcuts in BaseLayout
- Already present from earlier work: design tokens, hero live pill + wire underline draw, featured three-node wire, RSS per locale, topics pages, search dialog (⌘K), OG images, JSON-LD, EN/FR, sitemap, robots

## Known gaps / next candidates
- `ClientRouter` view-transition card→article morph not implemented (P2; risky with per-page scripts — needs `astro:page-load` refactor first)
- No comment counts / "latest comment" on cards (no comments system yet)
- No GitHub/contact links in footer (no URL known)
- 2 stories lack photo covers (only 5 images available)
- `prefers-reduced-motion` and axe pass not yet run; breakpoints verified only at ~755px preview width
- Light theme contrast pass pending
