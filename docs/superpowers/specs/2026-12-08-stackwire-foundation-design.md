# Stackwire editorial rebuild: design and architecture

**Date:** 2026-12-10
**Status:** Implemented
**Source brief:** `Docs/Stackwire — Product & Build Documentation.md` (sections 7, 11, 12, 16) plus the full-site audit
**Supersedes:** the 2026-12-08 foundation spec

## Intent

Turn the foundation into a complete, editorial-quality publication front end. The homepage should read as a considered news desk, not a component demo: a clear lead story, a quiet latest grid, real destinations for every control, and no decorative layer that competes with the copy.

The rebuild covers the editorial homepage, English and French story/topic/about routes, search, RSS, sitemap, robots, per-story social images and JSON-LD. It keeps the original constraints: Astro static output, plain CSS, no UI framework, and minimal client JavaScript.

## Goals

- A homepage with a deliberate hierarchy: headline, support, two actions, latest-story pill, three-node featured lead, latest grid, trust strip, newsletter.
- One visual atmosphere: quiet cyan against deep navy. No purple aurora, glass panel, mosaic or scroll-reveal effect.
- Real routes and links for every visible control, in both locales.
- A content model that powers pages, search, feed, sitemap and social images from one source.
- 44 px touch targets, visible focus, reduced-motion support, and no horizontal overflow from 360 px.
- Lighthouse-friendly output: no client framework, about 4 KB of shared JavaScript, self-hosted fonts.

## Non-goals

- Newsletter provider integration. The form validates input and says submission is not connected.
- Accounts, comments, bookmarks, paywall or personalisation.
- Analytics or tracking.
- Legal pages.
- Language negotiation and automatic locale detection.
- A CMS or editorial dashboard.

## Constraints

- Astro 7, static output, no adapter.
- Plain CSS with custom properties. No Tailwind, React, Vue or Svelte.
- Brand palette: Deep Navy `#1C1C28`, Cyan `#1EC1CB`, Midnight `#2A2A3D`, Mist `#9A9AB0`, Ice `#E6F8F9`; small text on light backgrounds uses deep cyan `#0E8C95`.
- Dark is the default theme. Light theme is a remembered preference.
- 8 px spacing grid; 12 and 16 px radii; 150–250 ms motion.
- Stories are paired English/French files with matching IDs, dates, categories, authors, sources and image metadata.

## Design decisions

### Page hierarchy

The homepage is a single column of five sections:

1. **Hero** — the wordmark-scale headline, a two-line support line, “Get the weekly digest” and “Read the latest”, and a compact latest-story pill above the headline. The pill is the newest published story, including date and reading time.
2. **Featured story** — a full-width card with category, date, reading time, author, title, summary, a three-node argument (`What happened`, `Why it matters`, `What to watch`), topic tags and a story CTA.
3. **Latest** — a six-card grid over a cyan radial atmosphere, preceded by a topic rail linking to real topic pages.
4. **How it works** — three editorial promises: sourcing, brevity, usefulness.
5. **Newsletter** — a single email field and a clear note that the provider is not connected yet.

A section heading rule with a cyan node separates the major blocks. `Featured story` and `Latest` labels sit at opposite ends of the rule, which keeps the reading order explicit.

### Palette and atmosphere

The page uses deep navy surfaces, white display type, muted blue-grey body text and cyan as the single accent. The only atmospheric effect is a low-opacity cyan radial glow behind Latest; it is decorative and `aria-hidden`.

Removed in this pass: `HeroMosaic`, `BackgroundGradientAnimation`, the purple aurora, the translucent glass panel, the pointer-following glow, the scroll-reveal script, `CategoryChips`, `AboutTeaser`, `WireDivider` and `WireGraphic`. The standalone Categories page was replaced by `/topics/`; the standalone About page is now the editorial page linked from the header and footer.

### Cards and links

Story cards are full-card links using a stretched title anchor. The source link is a separate anchor layered above the stretched link, so a reader can open the primary source without triggering the story. Every card exposes category, date, title, summary and source host. Reading time stays on the featured lead and story page, where it adds information; repeating “1 min read” on seven cards was noise.

Topic chips link to `/topics/<slug>/` instead of filtering in place. The topic index shows the latest story in each topic rather than a grid of identical “1 story” counts.

### Header

The header is a floating translucent pill, inset from the top and sides. It holds the logo, News/Topics/About links, search, theme toggle and language switcher on one 44 px row. Below 760 px the section links and the search label drop away; at 360 px the remaining controls are four 44 px targets (logo, search, theme, language) that fit without overflow. The current language is a 13 px mono label rather than an 11 px micro-label.

### Story, topic and editorial pages

- `/news/<id>/` and `/fr/news/<id>/` render the story title, summary, why-it-matters callout, Markdown body, sources, topic tags, related stories and a back link.
- `/topics/` lists every category with its latest dispatch. `/topics/<slug>/` shows that topic’s stories and a count.
- `/about/` is the editorial policy: how stories are chosen, how sources and corrections work, and how the desk is funded.
- All three share the same header, footer, search dialog and theme behaviour as the homepage.

### Search

Search is a native `<dialog>` rather than a route. It opens from the header, `⌘K` or `Ctrl+K`, loads `/search-index.json` on first open, normalises case and diacritics, and filters the title, summary, author, category and tags of the current locale only. The index stores one entry per story with nested `en` and `fr` payloads, so French search never matches English copy or links to an English page. Results are keyboard-focusable links. `Esc` closes the dialog and returns focus to the trigger. On mobile the dialog fills the viewport and the `Esc` key hint is hidden. The status line has singular and plural forms.

### i18n and routing

English is served at `/`; French at `/fr/`. `src/i18n/config.ts` owns locales, names and the default. `src/i18n/ui.ts` owns a typed dictionary for chrome and shared copy. `src/i18n/utils.ts` owns locale detection, translation, path localisation and alternate links.

`localizePath` appends a trailing slash to extensionless routes so internal links, canonical URLs, `hreflang` alternates, RSS links, sitemap entries and search-result links all agree with the static directory output. Query strings and hashes are preserved.

Pages are thin locale wrappers around shared views (`HomePage`, `StoryPage`, `TopicsPage`, `TopicPage`, `AboutPage`) so English and French cannot drift structurally.

### Content and metadata

`src/content.config.ts` defines two collections, `news` and `newsFr`, sharing one schema: title, derived slug, summary, date, updated, category enum, tags, author, optional image + alt, sources, `whyItMatters`, draft. Seven sample stories exercise every category in both locales.

`getPublishedStories(locale)` hides drafts and future dates, sorts newest first and returns the requested collection. Before returning, it asserts one-to-one ID parity and matching date, category, author, sources, draft and image metadata; a missing or drifted translation fails the build. `getStoryPairs()` supplies the search index and `renderStory()` narrows the union before rendering Markdown. The same collections feed the homepage, story/topic pages, search index, both RSS feeds and both OG image sets. OG images are generated at build time from SVG with `sharp` at 1200×630.

Every page emits canonical, English/French `hreflang`, `x-default`, Open Graph and Twitter card metadata. Story pages emit `NewsArticle` JSON-LD with the page locale, the localized section label and the locale-specific OG image; the homepage emits `WebSite`; About emits `AboutPage`. `/rss.xml`, `/fr/rss.xml`, `/sitemap.xml` and `/robots.txt` are static endpoints.

### Theme, motion and accessibility

An inline head script reads `localStorage.stackwire-theme` and sets `data-theme` before paint; dark is the default. The toggle updates `aria-pressed`, the label and the `theme-color` meta tag, and the choice persists across reloads.

Motion is limited to colour/border transitions, card lift, the search-dialog entrance and the header treatment. `prefers-reduced-motion: reduce` collapses animation and transition durations, turns off smooth scrolling, and leaves all content in its final state. Focus uses a 2 px cyan outline with a 3 px offset; full-card links draw the ring around the card. Interactive controls meet the 44 px target. The layout was checked at 360, 390, 768, 1024, 1365 and 1440 px.

### Newsletter

The form uses `novalidate` so it can show localised validation copy instead of the browser default. It validates a non-empty, valid email, but submission stops with a clear “provider is not connected” status. No address is stored or sent. With JavaScript disabled, a `<noscript>` note states the same limitation.

## File structure

```text
src/
  components/
    brand/Logo.astro
    home/
      Hero.astro
      FeaturedStory.astro
      LatestGrid.astro
      HowItWorks.astro
      NewsletterCTA.astro
    layout/
      Header.astro
      Footer.astro
      ThemeToggle.astro
      LanguageSwitcher.astro
    ui/
      Button.astro
      Tag.astro
      CategoryIcon.astro
      StoryCard.astro
      SectionHeading.astro
      TopicRail.astro
      SearchDialog.astro
      NewsletterForm.astro
  content/news/*.md
  content/news-fr/*.md
  content.config.ts
  i18n/config.ts
  i18n/ui.ts
  i18n/utils.ts
  layouts/BaseLayout.astro
  lib/
    stories.ts
    feed.ts
    categories.ts
    og.ts
  pages/
    index.astro
    fr/index.astro
    news/[id].astro
    fr/news/[id].astro
    topics/index.astro
    topics/[category].astro
    fr/topics/index.astro
    fr/topics/[category].astro
    about.astro
    fr/about.astro
    search-index.json.ts
    rss.xml.ts
    fr/rss.xml.ts
    sitemap.xml.ts
    robots.txt.ts
    og/default.png.ts
    og/[id].png.ts
    og/fr/default.png.ts
    og/fr/[id].png.ts
  styles/tokens.css
  styles/global.css
  views/
    HomePage.astro
    StoryPage.astro
    TopicsPage.astro
    TopicPage.astro
    AboutPage.astro
```

## Verification

- `npm run check`: 0 errors, 0 warnings, 0 hints across 53 files.
- `npm run build`: 34 pages plus two RSS feeds, sitemap, search index and 16 1200×630 PNGs.
- Static endpoint checks: `/search-index.json`, `/rss.xml`, `/fr/rss.xml`, `/sitemap.xml`, `/robots.txt`, English and French default/Per-story OG images return the expected content types.
- French story pages, search results, feed items and JSON-LD use French titles, summaries, bodies, section labels, categories and links.
- Browser review at 360, 390, 768, 1024, 1365 and 1440 px, in both themes and with reduced motion.
- Keyboard pass: skip link, header controls, search (`⌘K`/`Ctrl+K`, `Esc`, focus return) in both locales, cards, source links, newsletter form.
- Lighthouse against `npm run preview`: 99 performance, 100 accessibility, 100 best practices, 100 SEO on the homepage, story page, topic page, French homepage and About page.
- Contrast spot checks: newsletter note on surface 5.24:1, card date 5.86:1, footer text 8.66:1, accent text on elevated 7.13:1.

## Open items

- Newsletter provider and endpoint.
- Real domain and `SITE_URL`.
- Final editorial content to replace the seven sample stories.
- Language negotiation and automatic locale detection.
- Accounts, comments, bookmarks and legal pages, if they enter scope.
- A formal visual regression suite; current verification is browser- and Lighthouse-based.
