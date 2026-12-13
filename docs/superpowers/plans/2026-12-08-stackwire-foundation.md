# Stackwire Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Stackwire design-token layer, page shell, home-page layout and English/French language-switch foundation.

**Architecture:** Astro 7 static site with plain CSS custom properties. A typed i18n module drives chrome strings and path localisation; English routes live at `/`, French at `/fr/`. Content comes from an Astro content collection with six sample stories.

**Tech Stack:** Astro 7, TypeScript, plain CSS, self-hosted Fontsource variable fonts. No UI framework.

**Spec:** `docs/superpowers/specs/2026-12-08-stackwire-foundation-design.md`

## Global Constraints

- Palette: Navy `#1C1C28`, Midnight `#2A2A3D`, Cyan `#1EC1CB`, Mist `#9A9AB0`, Ice `#E6F8F9`, deep cyan `#0E8C95` for small text on light.
- Type: Space Grotesk 600/700 headings; Inter 400/500 body at 16 px/1.6; JetBrains Mono 500 metadata.
- H1 48, H2 32, H3 24 px; 8 px spacing grid; 12/16 px radii; 150–250 ms motion.
- Dark theme default, light theme remembered; text on cyan is navy.
- Touch targets ≥ 44 px; visible focus rings; respect `prefers-reduced-motion`.
- No Tailwind, no React/Vue/Svelte, no newsletter network calls.
- English at `/`, French at `/fr/`; all UI chrome translated.

## Review Focus

- A visitor with JavaScript disabled: theme defaults to dark, page content and links remain usable, newsletter form still validates natively.
- A visitor at 360 px width: header controls do not overflow, the hero and story grid stack without horizontal scroll, tap targets stay ≥ 44 px.
- A French visitor: `<html lang="fr">`, French chrome, switcher back to `/`, no English UI leakage other than story content.
- A keyboard-only visitor: skip link appears on focus, focus order follows the visual order, the theme toggle and language links announce their state.
- A returning visitor: the chosen theme applies before first paint and survives reload; the newsletter form never claims a subscription was stored.

---

### Task 1: i18n core and content helpers

**Files:**
- Create: `src/i18n/config.ts`
- Create: `src/i18n/ui.ts`
- Create: `src/i18n/utils.ts`
- Create: `src/lib/stories.ts`
- Modify: `astro.config.mjs`

**Interfaces:**
- Produces: `locales`, `defaultLocale`, `type Locale`, `localeNames`, `localeLabels`, `type UIStrings`, `ui`, `getLocaleFromUrl(url: URL): Locale`, `useTranslations(locale: Locale): (key: keyof UIStrings) => string`, `localizePath(path: string, locale: Locale): string`, `getAlternateLinks(pathname: string): { locale: Locale; path: string; label: string }[]`, `formatDate(date: Date, locale: Locale): string`, `readingTime(body?: string): number`, `getPublishedStories(): Promise<CollectionEntry<'news'>[]>`, `categoryLabel(category: string, locale: Locale): string`.

- [ ] **Step 1: Configure Astro i18n**

`astro.config.mjs`: `defaultLocale: 'en'`, `locales: ['en', 'fr']`, `routing: { prefixDefaultLocale: false }`, `prefetch: true`. Leave `site` unset until the domain is chosen.

- [ ] **Step 2: Write `src/i18n/config.ts`**

Export the locale tuple, derived `Locale`, default, names (`English`, `Français`), short labels (`EN`, `FR`), and HTML lang values.

- [ ] **Step 3: Write `src/i18n/ui.ts`**

Define `UIStrings` from the English dictionary and export `ui: Record<Locale, UIStrings>`. Cover: site tagline/description, nav, search/theme/language/sign-in labels, footer, hero, featured, latest, categories, how-it-works, newsletter, about teaser, reading time, skip link, error/success messages. French must be complete for every key.

- [ ] **Step 4: Write `src/i18n/utils.ts`**

Implement the four helpers. `localizePath` must be idempotent (`localizePath(localizePath('/news', 'fr'), 'fr') === '/fr/news'`), preserve query/hash, and return `/` or `/fr/` for the root.

- [ ] **Step 5: Write `src/lib/stories.ts`**

`getPublishedStories` reads the `news` collection, drops `draft: true` and dates after now, sorts newest first. `readingTime` counts words at 200 wpm, minimum 1. `formatDate` uses `Intl.DateTimeFormat` with `en-GB`/`fr-FR`, day/month/year, UTC.

- [ ] **Step 6: Verify**

Run `npx astro check`. Expected: no errors in the new modules.

---

### Task 2: Tokens and global styles

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Modify: `src/layouts/BaseLayout.astro` (temporary import; replaced in Task 4)

**Interfaces:**
- Produces: all `--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--duration-*`, `--ease-*`, `--container*`, `--header-height` tokens; global `.container`, `.container--narrow`, `.prose`, `.visually-hidden`, `.skip-link`, `.wire-rule`.

- [ ] **Step 1: Write `tokens.css`**

Primitives, semantic dark values on `:root`, light overrides on `:root[data-theme='light']`, type scale, spacing scale (8 px grid), radii, shadows, motion, layout widths, z-index. Set `color-scheme: dark` / `light` in the theme blocks.

- [ ] **Step 2: Write `global.css`**

Import the three Fontsource variable families, reset, base typography, focus-visible, selection, container/prose/visually-hidden/skip-link utilities, and a reduced-motion block that removes non-essential transitions.

- [ ] **Step 3: Verify**

Run `npm run build`. Expected: build succeeds; the generated CSS contains the token variables and font-face rules.

---

### Task 3: Brand and controls

**Files:**
- Create: `src/components/brand/Logo.astro`
- Create: `src/components/layout/ThemeToggle.astro`
- Create: `src/components/layout/LanguageSwitcher.astro`
- Create: `src/components/ui/Button.astro`
- Create: `src/components/ui/Tag.astro`
- Create: `src/components/ui/WireDivider.astro`
- Create: `src/components/ui/WireGraphic.astro`

**Interfaces:**
- `Logo` props: `locale: Locale`, optional `compact?: boolean`. Renders an `<a href={localizePath('/', locale)}>` with the S-wire SVG and the Stack/wire wordmark.
- `ThemeToggle` props: `locale: Locale`. Renders a 44 px button with sun/moon icons, `aria-pressed`, translated label.
- `LanguageSwitcher` props: `locale: Locale`. Renders one link per locale with `hreflang`, `lang`, `aria-current` and a path-preserving href.
- `Button` props: `href?: string`, `variant?: 'primary' | 'secondary' | 'ghost'`, `type?: 'button' | 'submit'`, `size?: 'md' | 'sm'`. Renders `<a>` when `href` is set, otherwise `<button>`.
- `Tag` props: `label: string`, optional `tone?: 'accent' | 'muted'`.
- `WireDivider` props: optional `label?: string`; decorative line with two end nodes and a centre node.
- `WireGraphic` props: optional `class?: string`; decorative abstract wire SVG, `aria-hidden="true"`.

- [ ] **Step 1: Build the logo mark**

SVG viewBox `0 0 40 40`: two white horizontal stack lines at y=15.5 and y=24.5 (x 6→34), a cyan S path with round caps, and cyan nodes at both ends. Wordmark: `Stack` in current text colour, `wire` in cyan. No stretching; fixed 40 px mark.

- [ ] **Step 2: Build the theme toggle**

Inline head script in `BaseLayout` (Task 4) sets the theme before paint. This component only handles the click: toggle `data-theme`, write `localStorage.stackwire-theme`, update `aria-pressed` and the translated label, and update the `theme-color` meta.

- [ ] **Step 3: Build the language switcher**

Use `getAlternateLinks(Astro.url.pathname)`. Render a compact monospace pair separated by a thin rule. Current locale gets `aria-current="page"` and accent colour; the other is a link. Do not use a `<select>`.

- [ ] **Step 4: Build Button, Tag, WireDivider, WireGraphic**

Styles only, consuming semantic tokens. Buttons: primary cyan/navy, secondary cyan outline, ghost text. Tags: mono, cyan on faint cyan, pill radius. Wire elements use `currentColor`/cyan and `vector-effect="non-scaling-stroke"`.

- [ ] **Step 5: Verify**

Run `npx astro check` and `npm run build`. Expected: both pass.

---

### Task 4: Document shell, header and footer

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/layout/Header.astro`
- Create: `src/components/layout/Footer.astro`
- Delete: `src/layouts/Layout.astro`, `src/components/Welcome.astro`

**Interfaces:**
- `BaseLayout` props: `locale: Locale`, `title: string`, `description: string`, optional `noindex?: boolean`.
- `Header` props: `locale: Locale`.
- `Footer` props: `locale: Locale`.

- [ ] **Step 1: Write `BaseLayout`**

`<html lang={locale} data-theme="dark">`; charset, viewport, generator, title, description, canonical from `Astro.url`, `hreflang` alternates for both locales plus `x-default`, OG/Twitter tags, `og:locale`, theme-color, favicon. Inline pre-paint theme script (try/catch around localStorage). Skip link, `<Header>`, `<main id="main">`, `<Footer>`. Import tokens, global CSS.

- [ ] **Step 2: Write `Header`**

Sticky, blurred navy, 1 px bottom border. Container row: Logo, desktop nav (News `/#latest`, Categories `/#categories`, About `/#about`), spacer, ThemeToggle, LanguageSwitcher. No search/sign-in until those routes exist. At < 720 px hide the nav links, keep logo and controls; no hamburger until there are more routes.

- [ ] **Step 3: Write `Footer`**

Top wire divider, logo + one-line tagline, three columns: sections (working anchors), elsewhere (RSS disabled note? omit), colophon (theme/language, copyright). Only working links. Copyright year computed. Language switcher repeated in the footer for mobile reach.

- [ ] **Step 4: Verify**

Run `npm run build`, then `npm run dev` and open `/`. Expected: no horizontal scroll at 360 px; theme toggle changes colours and survives reload; language switcher points to `/fr/`.

---

### Task 5: Content schema and sample stories

**Files:**
- Create: `src/content.config.ts`
- Create: `src/content/news/*.md` (six stories)

**Interfaces:**
- Produces: `news` collection; `CollectionEntry<'news'>` data shape used by `src/lib/stories.ts` and `StoryCard`.
- Fields: `title`, `summary`, `date`, `updated?`, `category`, `tags`, `author`, `image?`, `imageAlt?`, `sources[]`, `whyItMatters`, `draft`.

- [ ] **Step 1: Define the schema**

Use `defineCollection` + `glob({ pattern: '**/*.md', base: './src/content/news' })`. Category enum: Languages, Frameworks, AI and tools, Security, Cloud and DevOps, Open source, Industry. Enforce summary ≤ 200 chars, 1–5 tags, at least one source, non-empty whyItMatters. `slug` is derived from the file id, not frontmatter.

- [ ] **Step 2: Write six sample stories**

One per category except Industry, dates 2–8 Dec 2026, 120–180 word bodies following the brief's template (what happened, details, why it matters, what to watch, sources). Sources point to official project blogs. Add a top-of-file HTML comment marking each as sample content to replace. No fabricated version numbers or quotes.

- [ ] **Step 3: Verify**

Run `npm run build`. Expected: content sync succeeds and all six entries validate.

---

### Task 6: Home-page sections

**Files:**
- Create: `src/views/HomePage.astro`
- Create: `src/components/ui/StoryCard.astro`
- Create: `src/components/ui/CategoryChips.astro`
- Create: `src/components/ui/NewsletterForm.astro`
- Create: `src/components/ui/SectionHeading.astro`
- Create: `src/components/home/Hero.astro`
- Create: `src/components/home/FeaturedStory.astro`
- Create: `src/components/home/LatestGrid.astro`
- Create: `src/components/home/HowItWorks.astro`
- Create: `src/components/home/AboutTeaser.astro`
- Create: `src/components/home/NewsletterCTA.astro`

**Interfaces:**
- `StoryCard` props: `story: CollectionEntry<'news'>`, `locale: Locale`.
- `CategoryChips` props: `categories: { name: string; count: number }[]`, `locale: Locale`.
- `NewsletterForm` props: `locale: Locale`.
- `SectionHeading` props: `id?: string`, `title: string`, optional `link?: { href: string; label: string }`.

- [ ] **Step 1: Hero**

Left: H1 tagline, supporting sentence, primary `Read the latest` → `#latest`, secondary `Get the weekly digest` → `#newsletter`. Right: `WireGraphic` at low opacity, hidden below 900 px. A thin wire runs from the hero into the featured section.

- [ ] **Step 2: Featured story and latest grid**

Featured: 7/5 split, `WireGraphic` cover with category tag, title, summary, reading time. Latest: responsive 3/2/1 grid of the next five stories. Card: top wire rule with node, category + date, title link, summary, reading time. No image placeholders; typography and the wire do the work.

- [ ] **Step 3: Category chips and how-it-works**

Chips are static counts now (no category routes yet), labelled in the active locale. How-it-works: three points with wire nodes, not numbered markers.

- [ ] **Step 4: Newsletter CTA and about teaser**

Newsletter band: headline, frequency/format line, form, privacy note. About teaser: two sentences about the author and a link to `#about` (page comes later) — or omit the link if it would dead-end. Keep only working links.

- [ ] **Step 5: Newsletter behaviour**

Native `type="email"` + `required`; on submit prevent default, validate, then show a clear message that the provider is not connected yet. Never fake success. Success/error live regions.

- [ ] **Step 6: Verify**

Run `npx astro check` and `npm run build`. Open `/` and `/fr/`; check both themes at 360/768/1440 px.

---

### Task 7: Routes and final verification

**Files:**
- Create: `src/pages/index.astro`
- Create: `src/pages/fr/index.astro`
- Modify: `src/pages/index.astro` (replace starter)
- Update: `README.md`
- Update: `public/favicon.svg`

**Interfaces:**
- Both routes render `HomePage` with their locale and pass locale-appropriate `title`/`description` to `BaseLayout`.

- [ ] **Step 1: Wire the routes**

English `index.astro` and French `fr/index.astro` are thin wrappers. Remove the starter `Welcome` import and `Layout.astro` after confirming nothing else references them.

- [ ] **Step 2: Update favicon and README**

Favicon: navy rounded square with the cyan S-wire mark. README: project purpose, structure, commands, i18n notes, content authoring, what is intentionally not built yet.

- [ ] **Step 3: Verify the build**

Run `npm run check`, `npm run build`, then inspect `dist/index.html` and `dist/fr/index.html` for `lang`, canonical, hreflang and translated headings.

- [ ] **Step 4: Browser review**

Start `astro dev --background`, open `/` and `/fr/` in the in-app browser. Screenshot desktop and mobile, dark and light. Confirm no console errors, no horizontal scroll, focus rings visible, switcher and theme persist.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add Stackwire tokens, layout and i18n foundation"
```
