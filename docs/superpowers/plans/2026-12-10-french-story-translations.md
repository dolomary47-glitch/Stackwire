# Full French Story Translation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the French edition fully bilingual by adding French Markdown translations for all seven stories and routing every French surface — pages, search, RSS, JSON-LD and Open Graph images — through them.

**Architecture:** A second Astro content collection, `newsFr`, mirrors `news` with the same IDs and schema. `getPublishedStories(locale)` reads both collections, enforces one-to-one parity and returns the requested locale. French pages, search, feed and social images consume the French entries; English output stays unchanged.

**Tech Stack:** Astro 7 content collections, TypeScript, plain CSS, `sharp` for build-time OG images.

**Spec:** `docs/superpowers/specs/2026-12-10-french-story-translations-design.md`

**Repository note:** This project is not a git repository. Do not run commit commands. Each task ends with `npm run check` and a targeted build verification instead.

## Global Constraints

- Astro 7 static output, no adapter. Plain CSS. No React, Vue, Svelte, Tailwind or new dependency.
- English output stays unchanged: same URLs, copy, RSS items, OG images and JSON-LD.
- Every French file has the same filename/ID as its English original.
- `date`, `category`, `author`, `sources`, `draft`, `image`, `imageAlt` and `updated` must match between the English and French files.
- `category` keeps the English enum key (`Frameworks`, `Industry`, `Security`, `Open source`, `AI and tools`, `Cloud and DevOps`, `Languages`). Only display labels are translated.
- French frontmatter limits: `title` 40–90 characters, `summary` 40–200, `whyItMatters` 40–400, `tags` 1–5.
- French body headings are exactly `## Ce qui s'est passé`, `## Les détails` and `## Quoi surveiller`.
- Keep technical terms French developers use in English (`build`, `changelog`, `postmortem`, `pull request`, `staging`, `lockfile`, `framework`, `benchmark`) when translation would obscure meaning.
- Use French punctuation spacing (a space before `:` and `?`) and French quotation marks `« »` where the English uses quotes.
- Internal routes keep the trailing-slash form so canonical, `hreflang`, RSS, sitemap and search agree.
- 44 px touch targets, visible focus, reduced-motion support and no horizontal overflow from 360 px.
- The placeholder domain remains `https://stackwire.dev`; do not introduce a real domain.

## Review Focus

1. **Category enum drift:** a French file that stores `Sécurité` instead of `Security` must fail the build, not create an unknown category. Pinned in Task 1.
2. **One-sided translation:** adding an English story without a matching `news-fr` file must fail with a clear error, not silently serve English on `/fr/`. Pinned in Task 2.
3. **Heading drift:** a French body whose headings differ from `Ce qui s'est passé` / `Quoi surveiller` makes the featured lead render empty nodes. Pinned in Task 2.
4. **Locale leakage in search:** French search must not match English copy or link to English story pages. Pinned in Task 4 and exercised in Task 6.
5. **Mixed-language metadata:** French pages must not emit English `inLanguage`, `articleSection`, OG image or feed. Pinned in Tasks 3 and 5.

---

### Task 1: French content collection and translations

**Files:**
- Modify: `src/content.config.ts`
- Create: `src/content/news-fr/build-times-product-decision.md`
- Create: `src/content/news-fr/hiring-for-judgment.md`
- Create: `src/content/news-fr/lockfile-integrity-default-pipeline.md`
- Create: `src/content/news-fr/maintainers-ai-bug-reports.md`
- Create: `src/content/news-fr/smaller-models-code-editor.md`
- Create: `src/content/news-fr/staging-environment-purpose.md`
- Create: `src/content/news-fr/type-system-documentation.md`

**Interfaces:**
- Consumes: the existing `categories` enum and the existing `news` schema rules.
- Produces: the `newsFr` collection key and `CollectionEntry<'newsFr'>`; later tasks query it with `getCollection('newsFr', …)`.

- [ ] **Step 1: Prove the French collection is missing**

Run:

```bash
node --input-type=module - <<'EOF'
import { readdir } from 'node:fs/promises';
const en = (await readdir('src/content/news')).sort();
const fr = (await readdir('src/content/news-fr')).sort();
if (JSON.stringify(en) !== JSON.stringify(fr)) {
  console.error('French story files missing or mismatched');
  process.exit(1);
}
console.log('French story files match English');
EOF
```

Expected: FAIL with `ENOENT` for `src/content/news-fr`.

- [ ] **Step 2: Reuse the schema and register the French collection**

In `src/content.config.ts`, replace the inline schema with a shared `storySchema` and add `newsFr`:

```ts
const storySchema = z
  .object({
    title: z.string().min(40).max(90),
    summary: z.string().min(40).max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(categories),
    tags: z.array(z.string().min(1)).min(1).max(5),
    author: z.string().min(1),
    image: z.string().min(1).optional(),
    imageAlt: z.string().min(1).optional(),
    sources: z.array(z.url()).min(1),
    whyItMatters: z.string().min(40).max(400),
    draft: z.boolean().default(false),
  })
  .refine((data) => !data.image || Boolean(data.imageAlt), {
    message: 'imageAlt is required when image is set',
    path: ['imageAlt'],
  });

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: storySchema,
});

const newsFr = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news-fr' }),
  schema: storySchema,
});

export const collections = { news, newsFr };
```

- [ ] **Step 3: Create the seven French files**

Copy each English file's `date`, `category`, `author`, `sources` and `draft` exactly. Translate only `title`, `summary`, `tags`, `whyItMatters` and the body. Quote YAML strings that contain `: `. Write `tags` as a YAML list, one item per line, matching the English files.

Use these exact frontmatter values:

```text
build-times-product-decision.md
title: "Les temps de build deviennent un argument produit, pas un détail de CI"
summary: "Les équipes traitent la durée du pipeline comme une partie de l'expérience développeur. Cela change les outils adoptés et ceux qui sont abandonnés."
tags: Outils de build, Expérience développeur, CI
whyItMatters: "Un build lent taxe chaque changement. Quand les équipes choisissent leurs outils à la vitesse du retour d'information, les mainteneurs de frameworks doivent rivaliser sur autre chose que les fonctionnalités."

hiring-for-judgment.md
title: "Les équipes d'ingénierie recrutent pour le jugement, pas pour la culture framework"
summary: "Les entretiens évoluent vers le débogage, les compromis et la communication. Les questions spécifiques à un framework pèsent de moins en moins dans le signal."
tags: Recrutement, Culture d'ingénierie, Entretiens
whyItMatters: "Les frameworks changent plus vite que les carrières. Recruter pour le jugement facilite les passages entre stacks et rend plus difficile de simuler l'expérience avec du vocabulaire."

lockfile-integrity-default-pipeline.md
title: "La vérification de l'intégrité du lockfile entre dans le pipeline par défaut"
summary: "De plus en plus d'équipes vérifient que les dépendances installées correspondent à celles qui ont été relues. Le contrôle est peu coûteux, mais il change la façon d'approuver les mises à jour."
tags: Chaîne d'approvisionnement, Dépendances, CI
whyItMatters: "La plupart des incidents de chaîne d'approvisionnement commencent par une dépendance qui a changé après la revue. Rendre ces contrôles par défaut transforme un sujet de spécialiste en étape routinière."

maintainers-ai-bug-reports.md
title: "Les mainteneurs encadrent les rapports de bugs générés par IA"
summary: "Les projets open source ajoutent des règles de contribution qui exigent des étapes de reproduction et une relecture humaine. L'objectif est moins de bruit, pas moins de participation."
tags: Communauté, IA, Maintenance
whyItMatters: "La ressource la plus rare d'un mainteneur, c'est l'attention. Des règles claires la protègent sans fermer la porte aux nouveaux venus prêts à faire le travail."

smaller-models-code-editor.md
title: "Les petits modèles trouvent discrètement leur place dans l'éditeur de code"
summary: "Les modèles locaux et à faible latence prennent en charge les petites tâches répétitives de l'assistance au code. Résultat : des démos moins impressionnantes et un travail quotidien plus utile."
tags: IA, Outillage, Expérience développeur
whyItMatters: "L'unité utile de l'assistance IA est souvent une complétion rapide, pas une longue conversation. Cela rapproche les questions de coût et de confidentialité de la machine."

staging-environment-purpose.md
title: "Les équipes plateforme repensent la raison d'être du staging"
summary: "Copier la production coûte cher et reste rarement fidèle. Les équipes préfèrent des environnements plus petits, dédiés aux contrôles qui détectent vraiment les pannes."
tags: Ingénierie plateforme, Environnements, Tests
whyItMatters: "Un environnement de staging auquel personne ne fait confiance est pire que pas d'environnement du tout. Resserrer son objectif rend le signal plus clair et la facture plus légère."

type-system-documentation.md
title: "Le système de types devient la première ligne de documentation"
summary: "Des types bien nommés et des unions étroites remplacent les commentaires dans les bases de code qui doivent rester lisibles. Le compilateur est le lecteur qui ne saute jamais une ligne."
tags: TypeScript, Documentation, Types
whyItMatters: "La documentation dérive ; les types échouent bruyamment quand c'est le cas. Traiter la couche de types comme de la documentation rend le coût d'un changement visible dès la revue."
```

Use this body as the tone and structure exemplar for all seven files:

```markdown
<!-- Contenu d'exemple pour la prévisualisation. À remplacer avant le lancement. -->

## Ce qui s'est passé

La durée d'un build est passée d'indicateur d'infrastructure à argument produit. Les équipes de frameworks publient désormais des chiffres de démarrage à froid et de reconstruction à côté de leurs listes de fonctionnalités, et les équipes plateforme doivent défendre leurs choix de pipeline en même temps que leur architecture.

## Les détails

- Les builds incrémentaux sont la nouvelle base ; les reconstructions complètes sont traitées comme un mode de défaillance.
- Les sites riches en contenu ressentent la différence en premier, car chaque sauvegarde d'éditeur peut déclencher une reconstruction.
- La conversation passe de « que peut-il afficher » à « à quelle vitesse peut-il l'afficher à nouveau ».

## Quoi surveiller

Si les promesses de vitesse s'accompagnent de benchmarks reproductibles, et si les gains tiennent avec un vrai corpus de contenu plutôt qu'avec un dépôt hello-world.
```

Translate the remaining six bodies faithfully from their English originals. Keep the same three sections and three bullets in `Les détails`; do not add or remove claims. The first French body above is the exact expected text for `build-times-product-decision.md`.

- [ ] **Step 4: Prove the French files match**

Run the Step 1 command again.

Expected: PASS, `French story files match English`.

- [ ] **Step 5: Validate the schema**

Run:

```bash
npm run check
npm run build
```

Expected: `npm run check` reports 0 errors, 0 warnings and 0 hints. `npm run build` reports 34 pages and no content-schema errors. If TypeScript does not yet know `CollectionEntry<'newsFr'>`, run `npx astro sync` and repeat the checks.

- [ ] **Step 6: Prove a translated category is rejected**

Back up one file, change its category to the French label, build, restore, and rebuild:

```bash
cp src/content/news-fr/lockfile-integrity-default-pipeline.md /tmp/opencode/lockfile.md
sed -i 's/^category: Security$/category: Sécurité/' src/content/news-fr/lockfile-integrity-default-pipeline.md
npm run build > /tmp/opencode/category.log 2>&1; status=$?
cp /tmp/opencode/lockfile.md src/content/news-fr/lockfile-integrity-default-pipeline.md
npm run build > /tmp/opencode/rebuild.log 2>&1
if [ "$status" -eq 0 ]; then echo "Expected the bad category to fail"; exit 1; fi
grep -q 'Sécurité' /tmp/opencode/category.log
```

Expected: the first build fails on the `category` enum, the restore rebuild passes, and `Sécurité` appears in the failure log.

---

### Task 2: Locale-aware story layer and French pages

**Files:**
- Modify: `src/lib/stories.ts`
- Modify: `src/components/home/FeaturedStory.astro`
- Modify: `src/views/HomePage.astro`
- Modify: `src/views/StoryPage.astro`
- Modify: `src/views/TopicPage.astro`
- Modify: `src/views/TopicsPage.astro`
- Modify: `src/pages/fr/news/[id].astro`
- Modify: `src/pages/fr/topics/[category].astro`

**Interfaces:**
- Produces:
  - `type Story = CollectionEntry<'news'> | CollectionEntry<'newsFr'>`
  - `getPublishedStories(locale?: Locale): Promise<Story[]>`
  - `getStoryPairs(): Promise<{ en: Story; fr: Story }[]>`
  - `renderStory(story: Story): Promise<RenderResult>`
  - `whatHappened(body?: string, locale?: Locale): string`
  - `whatToWatch(body?: string, locale?: Locale): string`
- Consumes: the `newsFr` collection from Task 1.

- [ ] **Step 1: Prove the French homepage still renders English**

Run:

```bash
grep -q "Les temps de build deviennent" dist/fr/index.html
```

Expected: FAIL because the French homepage still contains the English title.

- [ ] **Step 2: Implement the locale-aware story layer**

In `src/lib/stories.ts`, add `render` to the existing `astro:content` import. Replace the `Story` type, `getPublishedStories`, `whatHappened` and `whatToWatch` with the following declarations (the import block is shown for context). Keep `readingTime`, `formatDate`, `categoryLabel`, `storyPath`, `topicPath`, `sourceHost`, `storySection` and `getCategoryCounts` unchanged.

```ts
import {
  getCollection,
  render,
  type CollectionEntry,
} from 'astro:content';

export type Story = CollectionEntry<'news'> | CollectionEntry<'newsFr'>;

const sectionHeadings: Record<
  Locale,
  { happened: string; watch: string }
> = {
  en: { happened: 'What happened', watch: 'What to watch' },
  fr: { happened: "Ce qui s'est passé", watch: 'Quoi surveiller' },
};

function assertStoryPairs(en: Story[], fr: Story[]): void {
  const enById = new Map(en.map((story) => [story.id, story]));
  const frById = new Map(fr.map((story) => [story.id, story]));

  for (const id of enById.keys()) {
    if (!frById.has(id)) {
      throw new Error(`Missing French translation for story "${id}".`);
    }
  }

  for (const id of frById.keys()) {
    if (!enById.has(id)) {
      throw new Error(`Missing English story for French translation "${id}".`);
    }
  }

  for (const [id, story] of enById) {
    const translation = frById.get(id)!;

    if (
      story.data.date.getTime() !== translation.data.date.getTime() ||
      story.data.updated?.getTime() !== translation.data.updated?.getTime()
    ) {
      throw new Error(`Story "${id}" has a different date in French.`);
    }

    if (story.data.category !== translation.data.category) {
      throw new Error(`Story "${id}" has a different category in French.`);
    }

    if (story.data.author !== translation.data.author) {
      throw new Error(`Story "${id}" has a different author in French.`);
    }

    if (
      JSON.stringify(story.data.sources) !==
      JSON.stringify(translation.data.sources)
    ) {
      throw new Error(`Story "${id}" has different sources in French.`);
    }

    if (story.data.draft !== translation.data.draft) {
      throw new Error(`Story "${id}" has a different draft state in French.`);
    }

    if (
      story.data.image !== translation.data.image ||
      story.data.imageAlt !== translation.data.imageAlt
    ) {
      throw new Error(`Story "${id}" has different image metadata in French.`);
    }
  }
}

export async function getPublishedStories(
  locale: Locale = 'en',
): Promise<Story[]> {
  const now = Date.now();
  const isPublished = (story: Story) =>
    !story.data.draft && story.data.date.getTime() <= now;

  const [en, fr] = await Promise.all([
    getCollection('news', isPublished),
    getCollection('newsFr', isPublished),
  ]);

  assertStoryPairs(en, fr);

  const stories: Story[] = locale === 'fr' ? fr : en;

  return stories.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export async function getStoryPairs(): Promise<
  { en: Story; fr: Story }[]
> {
  const en = await getPublishedStories('en');
  const fr = await getPublishedStories('fr');
  const frById = new Map(fr.map((story) => [story.id, story]));

  return en.map((story) => {
    const translation = frById.get(story.id);

    if (!translation) {
      throw new Error(`Missing French translation for story "${story.id}".`);
    }

    return { en: story, fr: translation };
  });
}

export function renderStory(story: Story) {
  return story.collection === 'newsFr' ? render(story) : render(story);
}

export function whatHappened(body?: string, locale: Locale = 'en'): string {
  return storySection(body, sectionHeadings[locale].happened);
}

export function whatToWatch(body?: string, locale: Locale = 'en'): string {
  return storySection(body, sectionHeadings[locale].watch);
}
```

- [ ] **Step 3: Route each page through the requested locale**

Make these exact call-site changes:

- `src/components/home/FeaturedStory.astro`: `whatHappened(body, locale)` and `whatToWatch(body, locale)`.
- `src/views/HomePage.astro`: `const stories = await getPublishedStories(locale);`
- `src/views/StoryPage.astro`: import and use `renderStory(story)` instead of `render(story)`, remove the now-unused `render` import, and use `const all = await getPublishedStories(locale);`
- `src/views/TopicPage.astro`: `(await getPublishedStories(locale)).filter(...)`
- `src/views/TopicsPage.astro`: `const stories = await getPublishedStories(locale);`
- `src/pages/fr/news/[id].astro`: `const stories = await getPublishedStories('fr');`
- `src/pages/fr/topics/[category].astro`: `const stories = await getPublishedStories('fr');`

Leave the English routes on the default `'en'`.

- [ ] **Step 4: Type-check and build**

Run:

```bash
npm run check
npm run build
```

Expected: 0 errors, 0 warnings, 0 hints; 34 pages.

- [ ] **Step 5: Prove French surfaces use French copy and headings**

Run:

```bash
grep -q "Les temps de build deviennent" dist/fr/index.html
grep -q "Ce qui s'est passé" dist/fr/index.html
grep -q "La durée d'un build est passée d'indicateur" dist/fr/index.html
grep -q "Si les promesses de vitesse s'accompagnent" dist/fr/index.html
grep -q "Build times are becoming" dist/index.html
grep -q "What happened" dist/index.html
! grep -q "Build times are becoming" dist/fr/index.html
grep -q "Les temps de build deviennent" dist/fr/topics/frameworks/index.html
grep -q "Les temps de build deviennent" dist/fr/news/build-times-product-decision/index.html
grep -q "Ce qui s'est passé" dist/fr/news/build-times-product-decision/index.html
grep -q "What happened" dist/news/build-times-product-decision/index.html
```

Expected: every command exits 0. In particular, the two French featured-node strings prove that `whatHappened` and `whatToWatch` found the translated headings; if the headings drift, those strings disappear and the nodes are filtered out.

- [ ] **Step 6: Prove a missing translation fails the build**

Run:

```bash
mv src/content/news-fr/type-system-documentation.md /tmp/opencode/type-system-documentation.md
npm run build > /tmp/opencode/parity.log 2>&1; status=$?
mv /tmp/opencode/type-system-documentation.md src/content/news-fr/type-system-documentation.md
if [ "$status" -eq 0 ]; then echo "Expected the missing translation to fail"; exit 1; fi
grep -q 'Missing French translation for story "type-system-documentation"' /tmp/opencode/parity.log
npm run build
```

Expected: the first build fails with the missing-translation error; the final rebuild passes.

---

### Task 3: French OG images and localized JSON-LD

**Files:**
- Modify: `src/lib/og.ts`
- Modify: `src/pages/og/[id].png.ts`
- Create: `src/pages/og/fr/[id].png.ts`
- Create: `src/pages/og/fr/default.png.ts`
- Modify: `src/views/StoryPage.astro`
- Modify: `src/layouts/BaseLayout.astro`

**Interfaces:**
- Produces:
  - `ogFooter: { en: string; fr: string }`
  - `OgOptions.footer?: string`
  - `/og/fr/default.png` and `/og/fr/<id>.png`
- Consumes: `getPublishedStories('fr')`, `categoryLabel(..., 'fr')`, `formatDate(..., 'fr')`, `story.readingTime`.

- [ ] **Step 1: Prove the French OG images are missing**

Run:

```bash
test -f dist/og/fr/default.png
```

Expected: FAIL because the file does not exist.

- [ ] **Step 2: Make the footer copy configurable**

In `src/lib/og.ts`, add:

```ts
export const ogFooter = {
  en: 'WHAT HAPPENED  ·  WHY IT MATTERS  ·  WHAT TO WATCH',
  fr: "CE QUI S'EST PASSÉ  ·  POURQUOI ÇA COMPTE  ·  QUOI SURVEILLER",
} as const;
```

Add `footer?: string` to `OgOptions`, destructure it in `ogSvg` with a default of `ogFooter.en`, and replace the hardcoded footer text with `${escapeXml(footer)}`.

- [ ] **Step 3: Add the French endpoints**

Create `src/pages/og/fr/[id].png.ts`:

```ts
import type { APIRoute } from 'astro';
import {
  categoryLabel,
  formatDate,
  getPublishedStories,
  readingTime,
  type Story,
} from '../../../lib/stories';
import { ogFooter, renderOgImage } from '../../../lib/og';
import { useTranslations } from '../../../i18n/utils';

export async function getStaticPaths() {
  const stories = await getPublishedStories('fr');

  return stories.map((story) => ({
    params: { id: story.id },
    props: { story },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { story } = props as { story: Story };
  const t = useTranslations('fr');
  const image = await renderOgImage({
    title: story.data.title,
    kicker: categoryLabel(story.data.category, 'fr'),
    meta: `${formatDate(story.data.date, 'fr')} · ${t('story.readingTime', {
      minutes: readingTime(story.body),
    })}`,
    footer: ogFooter.fr,
  });

  return new Response(new Uint8Array(image), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
```

Create `src/pages/og/fr/default.png.ts`:

```ts
import type { APIRoute } from 'astro';
import { ogFooter, renderOgImage } from '../../../lib/og';

export const GET: APIRoute = async () => {
  const image = await renderOgImage({
    title: "L'actu dev, câblée.",
    kicker: 'Stackwire',
    meta: "Ce qui s'est passé · Pourquoi ça compte · Quoi surveiller",
    footer: ogFooter.fr,
  });

  return new Response(new Uint8Array(image), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
```

Update `src/pages/og/[id].png.ts` to call `getPublishedStories('en')` and pass `footer: ogFooter.en`.

- [ ] **Step 4: Use French images and metadata on French pages**

In `src/views/StoryPage.astro`:

```ts
const ogImage =
  locale === 'fr' ? `/og/fr/${story.id}.png` : `/og/${story.id}.png`;
```

Use `inLanguage: locale`, `articleSection: categoryLabel(data.category, locale)`, `image: new URL(ogImage, site).href`, and pass `image={ogImage}` to `BaseLayout`.

In `src/layouts/BaseLayout.astro`:

```ts
const defaultImage =
  locale === 'fr' ? '/og/fr/default.png' : '/og/default.png';
const ogImage = new URL(image ?? defaultImage, site).href;
```

Remove the `image = '/og/default.png'` default from the destructuring so `image` can stay `undefined`. Keep every other page on the locale-aware default.

- [ ] **Step 5: Type-check and build**

Run:

```bash
npm run check
npm run build
```

Expected: 0 errors, 0 warnings, 0 hints; 34 pages.

- [ ] **Step 6: Verify image dimensions and locale metadata**

Run:

```bash
file dist/og/fr/*.png | grep -c '1200 x 630'
grep -q '"inLanguage":"fr"' dist/fr/news/lockfile-integrity-default-pipeline/index.html
grep -q '"articleSection":"Sécurité"' dist/fr/news/lockfile-integrity-default-pipeline/index.html
grep -q '/og/fr/lockfile-integrity-default-pipeline.png' dist/fr/news/lockfile-integrity-default-pipeline/index.html
grep -q '"inLanguage":"en"' dist/news/lockfile-integrity-default-pipeline/index.html
grep -q '"articleSection":"Security"' dist/news/lockfile-integrity-default-pipeline/index.html
grep -q '/og/lockfile-integrity-default-pipeline.png' dist/news/lockfile-integrity-default-pipeline/index.html
grep -q '/og/fr/default.png' dist/fr/index.html
grep -q '/og/default.png' dist/index.html
```

Expected: the first command prints `8`; every `grep` exits 0.

---

### Task 4: French search index and dialog

**Files:**
- Modify: `src/pages/search-index.json.ts`
- Modify: `src/components/ui/SearchDialog.astro`

**Interfaces:**
- Consumes: `getStoryPairs()` from Task 2.
- Produces: a search index entry shaped as `{ id, date, author, category: { en, fr }, en: SearchCopy, fr: SearchCopy }`, where `SearchCopy` is `{ title, summary, tags, href }`.

- [ ] **Step 1: Prove the search index has no French payload**

Run:

```bash
node --input-type=module - <<'EOF'
import { readFile } from 'node:fs/promises';
const items = JSON.parse(await readFile('dist/search-index.json', 'utf8'));
if (!items.every((item) => item.fr?.title && item.fr.href.startsWith('/fr/news/'))) {
  console.error('Search index has no French payload');
  process.exit(1);
}
console.log('French search payload present');
EOF
```

Expected: FAIL with `Search index has no French payload`.

- [ ] **Step 2: Build one paired entry per story**

Replace the body of `src/pages/search-index.json.ts` with:

```ts
import type { APIRoute } from 'astro';
import {
  categoryLabel,
  getStoryPairs,
  storyPath,
} from '../lib/stories';

export const GET: APIRoute = async () => {
  const pairs = await getStoryPairs();

  const items = pairs.map(({ en, fr }) => ({
    id: en.id,
    date: en.data.date.toISOString(),
    author: en.data.author,
    category: {
      en: categoryLabel(en.data.category, 'en'),
      fr: categoryLabel(fr.data.category, 'fr'),
    },
    en: {
      title: en.data.title,
      summary: en.data.summary,
      tags: en.data.tags,
      href: storyPath(en.id, 'en'),
    },
    fr: {
      title: fr.data.title,
      summary: fr.data.summary,
      tags: fr.data.tags,
      href: storyPath(fr.id, 'fr'),
    },
  }));

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
```

- [ ] **Step 3: Select the current locale in the dialog**

In `src/components/ui/SearchDialog.astro`, replace the `SearchItem` interface with:

```ts
interface SearchCopy {
  title: string;
  summary: string;
  tags: string[];
  href: string;
}

interface SearchItem {
  id: string;
  date: string;
  author: string;
  category: { en: string; fr: string };
  en: SearchCopy;
  fr: SearchCopy;
}
```

In `makeResult`, add `const copy = item[lang];` and use `copy.href`, `copy.title` and `copy.summary`. In `render`, replace the filter body with:

```ts
const copy = item[lang];

return normalize(
  [
    copy.title,
    copy.summary,
    item.author,
    item.category[lang],
    ...copy.tags,
  ].join(' '),
).includes(term);
```

Do not include the other locale's copy in the searchable text.

- [ ] **Step 4: Type-check and build**

Run:

```bash
npm run check
npm run build
```

Expected: 0 errors, 0 warnings, 0 hints; 34 pages.

- [ ] **Step 5: Verify the paired payload**

Run:

```bash
node --input-type=module - <<'EOF'
import { readFile } from 'node:fs/promises';
const items = JSON.parse(await readFile('dist/search-index.json', 'utf8'));
if (items.length !== 7) throw new Error(`Expected 7 items, got ${items.length}`);
const build = items.find((item) => item.id === 'build-times-product-decision');
if (!build) throw new Error('Missing build-times entry');
if (build.en.title === build.fr.title) throw new Error('Titles are not translated');
if (!build.fr.href.startsWith('/fr/news/')) throw new Error('French link is not localized');
if (!build.en.href.startsWith('/news/')) throw new Error('English link is not localized');
if (build.fr.tags.includes('Build tools')) throw new Error('French tags still contain English');
if (!items.every((item) => item.fr.title && item.fr.summary && item.fr.tags.length > 0)) {
  throw new Error('An item is missing French copy');
}
console.log('Search index is paired and localized');
EOF
```

Expected: `Search index is paired and localized`. The browser interaction check is in Task 6.

---

### Task 5: French RSS and feed discovery

**Files:**
- Create: `src/lib/feed.ts`
- Modify: `src/pages/rss.xml.ts`
- Create: `src/pages/fr/rss.xml.ts`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/components/layout/Footer.astro`
- Modify: `src/views/AboutPage.astro`

**Interfaces:**
- Produces: `renderFeed({ origin, locale }: { origin: URL; locale: Locale }): Promise<string>`.
- Consumes: `getPublishedStories(locale)`, `categoryLabel`, `readingTime`, `sourceHost`, `storyPath`, `localizePath`.

- [ ] **Step 1: Prove the French feed is missing**

Run:

```bash
test -f dist/fr/rss.xml
```

Expected: FAIL because the file does not exist.

- [ ] **Step 2: Extract a locale-aware feed builder**

Create `src/lib/feed.ts`. It imports `type { Locale } from '../i18n/config'` and `localizePath` from `../i18n/utils`. Move the `escapeXml` helper and the XML template from `src/pages/rss.xml.ts`, then make these replacements:

- `getPublishedStories()` → `getPublishedStories(locale)`.
- `storyPath(story.id, 'en')` → `storyPath(story.id, locale)`.
- `categoryLabel(story.data.category, 'en')` → `categoryLabel(story.data.category, locale)`.
- Channel `<link>` → `new URL(localizePath('/', locale), origin).href`.
- Channel `<language>` → `locale`.
- `atom:link` self → `new URL(localizePath('/rss.xml', locale), origin).href`.
- Channel description → `feedDescriptions[locale]` with:

```ts
const feedDescriptions: Record<Locale, string> = {
  en: 'Dev news, wired. Short, curated dispatches from the software world.',
  fr: "L'actu dev, câblée. Des brèves courtes et choisies sur le monde du développement.",
};
```

Keep `<title>Stackwire</title>`, the item fields, the caching headers and the `stackwire` namespace unchanged.

- [ ] **Step 3: Add both locale endpoints**

`src/pages/rss.xml.ts` becomes:

```ts
import type { APIRoute } from 'astro';
import { renderFeed } from '../lib/feed';

export const GET: APIRoute = async ({ site, url }) => {
  const origin = site ?? new URL(url.origin);
  const xml = await renderFeed({ origin, locale: 'en' });

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
```

Create `src/pages/fr/rss.xml.ts` with the same body, importing `../../lib/feed` and passing `locale: 'fr'`.

- [ ] **Step 4: Point each locale at its own feed**

- `src/layouts/BaseLayout.astro`: `const feedUrl = new URL(localizePath('/rss.xml', locale), site).href;` and add `localizePath` to the `../i18n/utils` import.
- `src/components/layout/Footer.astro`: `{ href: localizePath('/rss.xml', locale), label: t('footer.rss') }`.
- `src/views/AboutPage.astro`: `<a class="about__action" href={localizePath('/rss.xml', locale)}>`.

Leave `/sitemap.xml` global.

- [ ] **Step 5: Type-check and build**

Run:

```bash
npm run check
npm run build
```

Expected: 0 errors, 0 warnings, 0 hints; 34 pages.

- [ ] **Step 6: Validate and inspect both feeds**

Run:

```bash
xmllint --noout dist/rss.xml dist/fr/rss.xml
grep -q '<language>fr</language>' dist/fr/rss.xml
grep -q "Les temps de build deviennent" dist/fr/rss.xml
grep -q '/fr/news/build-times-product-decision/' dist/fr/rss.xml
grep -q 'href="https://stackwire.dev/fr/rss.xml"' dist/fr/rss.xml
grep -q '<language>en</language>' dist/rss.xml
grep -q "Build times are becoming" dist/rss.xml
! grep -q '/fr/' dist/rss.xml
grep -q 'https://stackwire.dev/fr/rss.xml' dist/fr/index.html
grep -q '/fr/rss.xml' dist/fr/about/index.html
```

Expected: `xmllint` prints nothing; every `grep` exits 0; the English feed contains no `/fr/` links.

---

### Task 6: Documentation and full bilingual verification

**Files:**
- Modify: `README.md`
- Modify: `docs/superpowers/specs/2026-12-08-stackwire-foundation-design.md`

- [ ] **Step 1: Update the README**

Make these changes:

- Status: French pages now translate both chrome and story content.
- Routes table: add `/fr/rss.xml` and `/og/fr/default.png`, `/og/fr/<id>.png`.
- Structure: `content/news/` for English, `content/news-fr/` for French.
- Content: explain that each story has one file per locale with the same ID; `date`, `category`, `author`, `sources`, `draft` and image metadata must match; the build fails on a missing counterpart.
- Languages: replace “Story content is English-only for now” with the bilingual model. Mention French search, `/fr/rss.xml` and French OG images.
- Verification: update to “34 pages plus two feeds, sitemap, search index and 16 OG images.”
- Not built yet: remove “Full French editorial translation”; keep language negotiation.

- [ ] **Step 2: Update the rebuild spec**

In `docs/superpowers/specs/2026-12-08-stackwire-foundation-design.md`:

- Remove “Full French story translation” from Non-goals.
- Replace “Stories remain English; French translates interface chrome” with the paired-collection rule.
- Update “Content and metadata” to describe `news` + `newsFr`, locale-aware queries, parity enforcement, French RSS/OG/search and localized JSON-LD.
- Add `content/news-fr/*.md`, `lib/feed.ts`, `pages/fr/rss.xml.ts` and `pages/og/fr/*.png.ts` to the file structure.
- Update Verification counts and bilingual checks.
- Remove “French editorial translation” from Open items; keep language negotiation.

- [ ] **Step 3: Run the full static checks**

Run:

```bash
npm run check
npm run build
```

Expected: 0 errors, 0 warnings, 0 hints; 34 pages, two RSS feeds and 16 OG images.

- [ ] **Step 4: Verify endpoints and images**

Run:

```bash
xmllint --noout dist/rss.xml dist/fr/rss.xml dist/sitemap.xml
file dist/og/fr/*.png | grep -c '1200 x 630'
node --input-type=module - <<'EOF'
import { readFile } from 'node:fs/promises';
const items = JSON.parse(await readFile('dist/search-index.json', 'utf8'));
if (items.length !== 7) throw new Error(`Expected 7 search entries, got ${items.length}`);
if (!items.every((item) => item.en.href.startsWith('/news/') && item.fr.href.startsWith('/fr/news/'))) {
  throw new Error('A search entry is not localized');
}
console.log('7 paired search entries');
EOF
grep -q '"inLanguage":"fr"' dist/fr/news/build-times-product-decision/index.html
grep -q '/og/fr/build-times-product-decision.png' dist/fr/news/build-times-product-decision/index.html
grep -q 'rel="canonical" href="https://stackwire.dev/fr/news/build-times-product-decision/"' dist/fr/news/build-times-product-decision/index.html
grep -q 'hreflang="fr" href="https://stackwire.dev/fr/news/build-times-product-decision/"' dist/fr/news/build-times-product-decision/index.html
grep -q 'hreflang="en" href="https://stackwire.dev/news/build-times-product-decision/"' dist/fr/news/build-times-product-decision/index.html
grep -q '<loc>https://stackwire.dev/fr/news/build-times-product-decision/</loc>' dist/sitemap.xml
grep -q 'https://stackwire.dev/fr/rss.xml' dist/fr/index.html
```

Expected: `xmllint` prints nothing, the image count is `8`, the script prints `7 paired search entries`, and every `grep` exits 0.

- [ ] **Step 5: Crawl every internal URL**

Start the production preview on port 4322 in the background with `npm run preview -- --port 4322` and wait for `http://localhost:4322/` to return 200. Then run:

```bash
node --input-type=module - <<'EOF' > /tmp/opencode/stackwire-urls.txt
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}

const urls = new Set();
for (const file of await walk('dist')) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (!match[1].startsWith('//')) urls.add(match[1]);
  }
}
for (const url of [...urls].sort()) console.log(url);
EOF
wc -l /tmp/opencode/stackwire-urls.txt
while read -r url; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:4322${url}")
  if [ "$code" != "200" ]; then echo "$code $url"; fi
done < /tmp/opencode/stackwire-urls.txt
```

Expected: the URL file includes `/fr/rss.xml`, and the loop prints nothing because every URL returns 200. Do not pin a total count; the CSS filenames change with each build.

- [ ] **Step 6: Browser-check the French edition**

Use the browser tool against `http://localhost:4322`:

1. At 360 px, open `/fr/`. Confirm the French featured title, French latest cards, no horizontal scroll and no undersized controls.
2. Open `/fr/news/build-times-product-decision/`. Confirm French body headings `Ce qui s'est passé`, `Les détails`, `Quoi surveiller`, French sources section labels and French related-story cards.
3. Open `/fr/topics/frameworks/`. Confirm the French story title and date.
4. Open `/fr/about/`. Confirm the RSS link points to `/fr/rss.xml`.
5. Press `Ctrl+K`, type `sécurité`, and confirm the result title is French and the link goes to `/fr/news/lockfile-integrity-default-pipeline/`. Confirm the status reads `1 actu`.
6. Press `Esc`, confirm focus returns to the search trigger. Repeat search on `/` with `security`; confirm the English title, `/news/` link and `1 story`.
7. At 1440 px, repeat the French homepage and story page checks. Toggle the theme on a French page and confirm the preference persists.
8. Confirm the browser console is clean.

Expected: all checks pass with no English story copy, English metadata or broken links on `/fr/`.

- [ ] **Step 7: Clean up**

Stop the preview server and close the browser tabs opened for the audit.

Expected: no preview process left running; the dev server on `http://localhost:4321` remains available.
