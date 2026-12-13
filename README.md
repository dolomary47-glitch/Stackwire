# Stackwire

Short, curated dispatches from the software world. What happened, why it matters, and what to do next.

Stackwire is an Astro 7 static site with a plain-CSS design-token system, an English/French interface, and no client framework. It ships a complete editorial front end: homepage, story pages, topic pages, an editorial page, search, RSS, sitemap and social images.

## Status

The site is implemented with seven sample stories. English pages are served at `/`; French pages live under `/fr/` and translate both the chrome and the story content. The newsletter form validates input and reports that no provider is connected; it never claims a subscription was stored.

## Routes

| Route | Purpose |
| :--- | :--- |
| `/`, `/fr/` | Editorial homepage: three-node featured lead, latest grid, trust strip, newsletter |
| `/news/<id>/`, `/fr/news/<id>/` | Story detail, sources, topics and related reading |
| `/topics/`, `/fr/topics/` | Topic index with the latest dispatch in each topic |
| `/topics/<slug>/`, `/fr/topics/<slug>/` | Topic detail with its stories |
| `/about/`, `/fr/about/` | Editorial policy and sourcing standards |
| `/search-index.json` | Bilingual search corpus consumed by the dialog |
| `/rss.xml`, `/fr/rss.xml` | English and French RSS feeds |
| `/sitemap.xml` | Sitemap with English/French `hreflang` alternates |
| `/robots.txt` | Crawler policy and sitemap pointer |
| `/og/default.png`, `/og/<id>.png` | English build-time Open Graph images |
| `/og/fr/default.png`, `/og/fr/<id>.png` | French build-time Open Graph images |

Search is a dialog rather than a page. Open it with the header button, `⌘K` or `Ctrl+K`, type to filter, and press `Esc` to close.

## Commands

| Command           | Action                                             |
| :---------------- | :------------------------------------------------- |
| `npm install`     | Install dependencies                               |
| `npm run dev`     | Start the dev server at `http://localhost:4321`    |
| `npm run build`   | Build the static site to `./dist/`                 |
| `npm run preview` | Preview the production build locally               |
| `npm run check`   | Run Astro and TypeScript diagnostics               |

## Stack

- Astro 7, static output, no adapter.
- TypeScript.
- Plain CSS custom properties. No Tailwind, React, Vue or Svelte.
- Self-hosted variable fonts via Fontsource: Space Grotesk (headings), Inter (body), JetBrains Mono (metadata).
- `sharp` for build-time Open Graph images generated from SVG.

## Structure

```text
src/
  components/
    brand/       Logo
    home/        Hero, featured lead, latest grid, trust strip, newsletter
    layout/      Header, footer, theme and language controls
    ui/          Buttons, tags, cards, section headings, search, newsletter
  content/news/     English Markdown stories
  content/news-fr/  French Markdown stories, same IDs as English
  i18n/             Locale config, UI strings, path helpers
  layouts/          Document shell, SEO tags, JSON-LD, pre-paint theme script
  lib/              Story queries, feed builder, categories, reading time, OG renderer
  pages/         Locale routes plus RSS, sitemap, robots, search index, OG images
  styles/        Design tokens and global CSS
  views/         Home, story, topic, topics-index and about compositions
public/          Logo, favicons
docs/            Design spec and implementation plan
```

## Content

Each story has two files: `src/content/news/<id>.md` in English and `src/content/news-fr/<id>.md` in French. The filename is the slug and must match across locales. Both collections share one schema in `src/content.config.ts`:

- `title`: 40–90 characters.
- `summary`: 40–200 characters.
- `date`: publication date; future dates stay hidden.
- `category`: one of Languages, Frameworks, AI and tools, Security, Cloud and DevOps, Open source, Industry.
- `tags`: 1–5 entries.
- `sources`: at least one URL.
- `whyItMatters`: 40–400 characters.
- `draft`: `true` hides the story.
- `image` and `imageAlt`: optional, but both are required together.

`date`, `category`, `author`, `sources`, `draft`, `image` and `imageAlt` must match between the English and French files. `category` keeps the English enum key; only the display label is translated. The build fails loudly when a translation is missing or that metadata drifts.

English bodies use `## What happened`, `## The details` and `## What to watch`; French bodies use `## Ce qui s'est passé`, `## Les détails` and `## Quoi surveiller`. The homepage extracts the first and last sections for the featured lead.

The seven current stories are sample content, marked in each file. Replace them before launch. OG images are regenerated from each story’s title, category, date and reading time during `npm run build`, in both languages.

## Languages

- English is served at `/`; French at `/fr/`.
- UI copy lives in `src/i18n/ui.ts`. Both dictionaries must stay complete; TypeScript checks the French keys against the English shape.
- Locale configuration is in `src/i18n/config.ts`; path helpers are in `src/i18n/utils.ts`.
- Story content is bilingual: `getPublishedStories(locale)` reads the matching collection and asserts one-to-one parity before rendering. French pages, search, `/fr/rss.xml` and French OG images all use the French files.
- Search stores one entry per story with `en` and `fr` payloads; the dialog filters only the current locale’s title, summary, tags, author and category.
- `localizePath` keeps internal links on the trailing-slash form used by the generated routes, so canonical, `hreflang` and sitemap URLs agree.
- To add a locale, update the config and UI dictionary, then add routes under `src/pages/<locale>/`.

## Design notes

- Dark is the default theme; light is remembered in `localStorage` under `stackwire-theme`. An inline head script applies the choice before first paint.
- The floating header keeps navigation, search, theme and language controls on one 44 px row. It collapses section links and the search label below 760 px, leaving a compact 44 px control cluster at 360 px.
- The homepage is editorial rather than a dashboard: a headline, two actions, an above-the-fold latest-story pill, a three-node featured lead, a six-card latest grid, a trust strip and a newsletter block.
- The featured lead and latest grid use a quiet cyan atmosphere instead of the earlier purple aurora, glass panel or scroll-reveal script.
- Story cards are full-card links via a stretched title link; the source link sits above it and remains separately clickable. Reading time is shown on the featured lead and story page, not repeated on every card.
- Topic chips link to real topic pages; the homepage does not filter stories client-side.
- Motion is limited to hover/focus transitions, the search-dialog entrance and the header treatment. Everything is disabled under `prefers-reduced-motion`.
- Focus is visible on every interactive element. Touch targets are at least 44 px high, and the layout has no horizontal overflow from 360 px upward.

## SEO and metadata

- Every page has a canonical URL, English/French `hreflang` alternates, an `x-default` link, Open Graph and Twitter card metadata.
- Story pages emit `NewsArticle` JSON-LD; the homepage emits `WebSite`; About emits `AboutPage`.
- Open Graph images are 1200×630 PNGs generated at build time from SVG with `sharp`.
- RSS, sitemap and `robots.txt` are static endpoints generated from the same story data as the pages.
- The placeholder domain is `https://stackwire.dev`. Set `SITE_URL` or edit `astro.config.mjs` before deploying so canonical, feed, sitemap and OG URLs are correct.

## Verification

- `npm run check` passes with 0 errors, 0 warnings and 0 hints.
- `npm run build` emits 34 pages plus two feeds, the sitemap, the search index and 16 OG images.
- Local Lighthouse runs against `npm run preview` scored 99 performance and 100 accessibility, best practices and SEO on the homepage, story page, topic page, French homepage and About page.
- Browser review covers 360, 768, 1365 and 1440 px, both themes, keyboard search (`⌘K`/`Ctrl+K`, `Esc`) and reduced motion.

## Not built yet

- Newsletter provider integration.
- Accounts, comments and bookmarks.
- Legal pages.
- Language negotiation and automatic locale detection.
- Analytics or tracking; none is installed.
