# Full French story translations

**Date:** 2026-12-10
**Status:** Proposed
**Scope:** All seven published stories, plus every French surface that currently exposes English story copy.

## Intent

The French site currently translates its interface but renders the same English story objects on `/fr/`. This change makes the French edition genuinely bilingual: French readers get French headlines, summaries, argument copy, body text, tags, search results, social images and feed items, while the English edition stays unchanged.

## Goals

- Translate all seven sample stories into natural French, not a literal word-for-word rendering.
- Keep one canonical English story per ID and pair it with a French translation with the same ID.
- Use French story data on `/fr/` for the hero, featured lead, latest cards, topic pages, story pages and related stories.
- Localize French search, `NewsArticle` JSON-LD, Open Graph images and RSS.
- Preserve existing URLs, dates, sources, categories, author and `hreflang` pairs.
- Keep English RSS, English OG images and English pages exactly as they are.

## Non-goals

- Automatic translation or a third locale.
- A CMS or translator dashboard.
- Translating source URLs or changing story metadata such as publication dates.
- Translating the author name.
- Changing the English copy.

## Approaches considered

1. **Parallel French content collection (chosen).** Add `src/content/news-fr/*.md` with the same filenames as the English stories. The schema stays the same, Markdown bodies render normally, and a locale-aware query selects the right collection.
2. **French fields inside the English file.** Add `titleFr`, `summaryFr`, `whyItMattersFr`, `tagsFr` and a second Markdown body to each English file. This avoids a second collection but makes frontmatter large and awkward, and splitting/rendering a second body is fragile.
3. **Sidecar JSON translations.** Keep French copy in `src/content/translations/fr/*.json`. This separates content from metadata but requires a custom Markdown renderer and splits the translated body away from the translation file format.

Option 1 is the only approach that keeps translated stories as first-class Markdown, preserves the existing schema and content pipeline, and lets Astro render French bodies without custom parsing.

## Design

### Content model

- Add `newsFr` to `src/content.config.ts`, reusing the same schema as `news`.
- French files live at `src/content/news-fr/<id>.md`, using the same IDs as the English files:
  - `build-times-product-decision`
  - `hiring-for-judgment`
  - `lockfile-integrity-default-pipeline`
  - `maintainers-ai-bug-reports`
  - `smaller-models-code-editor`
  - `staging-environment-purpose`
  - `type-system-documentation`
- Each French file translates `title`, `summary`, `whyItMatters`, `tags` and the Markdown body.
- `date`, `category`, `author`, `sources`, `draft`, `image` and `imageAlt` stay aligned with the English source. Category values remain the English enum keys so labels and topic slugs keep working.
- French section headings are `## Ce qui s'est passé`, `## Les détails`, `## Quoi surveiller`.
- Every published English story must have a French counterpart. A small pairing helper will fail loudly during the build if one is missing, rather than silently serving English on `/fr/`.

### Story queries and types

- Introduce a shared `Story` type covering entries from either collection.
- Make story queries locale-aware, for example `getPublishedStories(locale = 'en')`, and add `getStoryTranslation(id, 'fr')` for pairing.
- `whatHappened` and `whatToWatch` accept a locale and match the translated section headings.
- English pages keep calling the helpers with `'en'`, so their output does not change.
- French routes use the French collection for `getStaticPaths`, titles, cards and bodies.

### French surfaces

- **Homepage:** `/fr/` uses the French featured story and six French latest cards.
- **Story pages:** `/fr/news/<id>/` renders the French body, why-it-matters copy, tags and related stories.
- **Topics:** `/fr/topics/` and `/fr/topics/<slug>/` use French story titles, summaries and dates; category labels stay localized as they are now.
- **Search:** `/search-index.json` stores one entry per story with `en` and `fr` payloads. The dialog selects the current locale, so French search matches French title, summary, category and tags.
- **JSON-LD:** French story pages emit `inLanguage: 'fr'`, localized `articleSection`, keywords and image URL.
- **OG images:** add `/og/fr/default.png` and `/og/fr/<id>.png`, generated from French titles and metadata, with French footer labels. French pages use them; English pages keep `/og/...`.
- **RSS:** add `/fr/rss.xml` with French titles, summaries and category labels. The English feed stays at `/rss.xml`. Each locale discovers and links its own feed; footer and About links follow the locale.
- **Sitemap and hreflang:** keep the existing pairs; both locales resolve to real pages.

### Editorial rules

- Keep technical terms that French developers actually use in English where translation would obscure them (`build`, `changelog`, `postmortem`, `pull request`), but write the surrounding prose in French.
- Preserve the article's argument and structure; do not add or remove claims.
- Keep titles within 40–90 characters, summaries within 40–200 and `whyItMatters` within 40–400 so the existing schema passes.
- Use French typographic spacing before `:` and `?`, and French quotation marks where appropriate.

### Files that change

- `src/content.config.ts`
- `src/lib/stories.ts`
- `src/components/home/Hero.astro`
- `src/components/home/FeaturedStory.astro`
- `src/components/ui/SearchDialog.astro`
- `src/views/HomePage.astro`
- `src/views/StoryPage.astro`
- `src/views/TopicPage.astro`
- `src/views/TopicsPage.astro`
- `src/pages/fr/news/[id].astro`
- `src/pages/fr/topics/[category].astro`
- `src/pages/fr/topics/index.astro`
- `src/pages/search-index.json.ts`
- `src/pages/rss.xml.ts`
- new `src/pages/fr/rss.xml.ts`
- new `src/pages/og/fr/default.png.ts`
- new `src/pages/og/fr/[id].png.ts`
- `src/lib/og.ts`
- `src/layouts/BaseLayout.astro`
- `src/components/layout/Footer.astro`
- `src/views/AboutPage.astro`
- seven `src/content/news-fr/*.md` files
- README, design spec and this design record

## Verification

- `npm run check` and `npm run build` pass.
- All seven French story pages render French body text and titles.
- French homepage, topic index, topic pages and related-story cards show French story copy.
- French search returns French results for French queries; English search still returns English copy.
- `/fr/rss.xml` and `/rss.xml` both validate and contain the correct language.
- French OG images exist and French pages reference them.
- `hreflang`, canonical URLs, sitemap entries and JSON-LD language values agree.
- Browser review at 360 and 1440 px in both themes; no new overflow or small targets.

## Open calls

- Translation files use the existing `Stackwire` author and the same publication dates and sources.
- Missing translations fail the build until added. This is intentional for a bilingual edition; it is documented in the contribution notes.
- French RSS is added now rather than left as a follow-up because "full translation" includes the feed.
