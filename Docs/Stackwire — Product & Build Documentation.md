# Stackwire — Product & Build Documentation

Version 1.0 · December 8, 2026 · Owner: the Stackwire founder

This document explains everything needed to understand, design and build Stackwire, even for someone who has never heard of it. Items marked **\[To confirm\]** are open decisions the owner still has to make.

## 1. Overview

**What it is.** Stackwire is a web publication about news from the software development world. The owner publishes short, curated, opinionated news items. Anyone can read without an account. An optional account lets readers comment and use small extras.

**Tagline (proposal).** Dev news, wired. **\[To confirm\]**

**The problem.** Developers are flooded by noisy aggregators and endless newsletters. Most items are repeated everywhere and few explain why a change matters.

**The promise.** Every story is fast to read and answers three questions: what happened, why it matters, and what a developer should do about it.

**Decisions already made**

- Name: Stackwire.
- Framework: Astro.
- Brand colors: Deep Navy #1C1C28 and Cyan #1EC1CB.
- Logo: an S-shaped mark made of a cyan wire with two nodes and two white lines (the stack); the wordmark is “Stack” in white and “wire” in cyan. It lives on the design canvas.
- Only the owner publishes news. Accounts are optional and mainly for comments.
- The idea is validated before heavy building (see section 3).

**Open decisions**

- Niche or editorial angle (for example Rust, AI tooling, security, a regional dev scene, or general dev news). **\[To confirm\]**
- Comments system: ready-made tool first, own accounts later (recommended, see section 11). **\[To confirm\]**
- Domain name, hosting provider and newsletter provider. **\[To confirm\]**
- Languages: English only at launch is assumed.

## 2. Goals, non-goals and success metrics

**Goals**

- Publish a few high-quality dev news items per week that readers trust.
- Build a loyal audience through the site, an RSS feed and a newsletter.
- Let readers discuss stories without forcing sign-up.
- Keep the site extremely fast, accessible and cheap to run.

**Non-goals for the first versions**

- No user-submitted articles and no multi-author CMS.
- No paywall and no ads.
- No mobile app.
- No mandatory registration to read.

**Success metrics**

- Validation: 100 to 200 newsletter subscribers within 4 weeks of the first post.
- At least 30% returning visitors after 8 weeks.
- At least 2 pages per session on average.
- Comment rate of 1 to 3% of readers.
- Lighthouse score of 95 or more on performance, accessibility, SEO and best practices.

## 3. Validation plan

Goal: prove people want this before investing in a custom build.

1. Choose a niche and write one sentence: “Stackwire gives \[audience\] \[benefit\] in \[format\].”
2. Publish 8 to 12 news items over 2 to 4 weeks using the cheapest tool available (a simple Astro starter or a newsletter platform).
3. Share them on Reddit, X, LinkedIn, Discord and relevant communities.
4. Collect a list: visits, subscribers, replies, shares.
5. Decision rule: if subscribers and returning visits grow without paid promotion, continue to the full build. If not, change the niche or format and retest.

## 4. User personas

These are hypotheses based on the idea, not research. Replace them with real data after validation.

**Persona 1: Amina, the busy mid-level developer (primary reader)**

- 27, full-stack developer, reads on her phone during commutes and breaks.
- Goal: stay informed in 5 minutes a day without reading ten sources.
- Frustrations: clickbait, duplicated stories, long articles with little substance.
- Needs: short summaries, clear “why it matters”, links to primary sources, dark mode.

**Persona 2: Marc, the tech lead who curates for his team**

- 38, leads a team of 8, needs to know about breaking changes, security issues and tools worth adopting.
- Goal: find items worth sharing with the team quickly.
- Needs: categories, search, shareable links, an RSS feed and a weekly digest.

**Persona 3: Leo, the junior developer and commenter**

- 21, learning, wants to understand trends and ask questions.
- Goal: discuss stories and learn from replies.
- Needs: easy login (GitHub or email), friendly comment space, notifications for replies later.

**Persona 4: The owner, author and admin**

- Publishes news, moderates comments, watches analytics.
- Goal: publish a story in under 15 minutes, with no technical friction.
- Needs: simple Markdown writing, a template, preview, scheduling, and spam control.

## 5. Use cases and user stories

Each story has acceptance criteria (AC) that define when it is done.

**UC-01 Read the latest news.** As a visitor, I open the home page and see the newest stories.

- AC: stories appear newest first with title, category, date, reading time and summary; no login required.

**UC-02 Read a full story.** As a reader, I open a story page.

- AC: shows title, date, author, category tags, summary, body, sources, related stories and comments; readable at 360 px width.

**UC-03 Filter by category or tag.** As a reader, I click a category.

- AC: a page lists only matching stories, with pagination after 12 items.

**UC-04 Search.** As a reader, I type a keyword.

- AC: results appear within one second and open the matching story.

**UC-05 Subscribe to the newsletter.** As a reader, I enter my email.

- AC: valid email required; confirmation (double opt-in) is sent; a success message is shown; unsubscribe link in every email.

**UC-06 Comment on a story.** As a signed-in reader, I write a comment.

- AC: login via GitHub or email; comment appears after posting (or after approval if moderation is on); I can edit or delete my own comment.

**UC-07 Sign in or sign up.** As a visitor, I choose to create an account.

- AC: sign-in is optional and never blocks reading; works with GitHub and email magic link; I can delete my account.

**UC-08 Follow via RSS.** As a reader, I add the feed to my reader app.

- AC: a valid RSS feed lists the last 30 stories with full summaries.

**UC-09 Share a story.** As a reader, I share a story link.

- AC: the link shows a correct title, description and image preview on social networks.

**UC-10 Publish a story (owner).** As the owner, I add a Markdown file and push it.

- AC: the site rebuilds automatically and the story is live within 5 minutes; a story with a future date stays hidden until that date.

**UC-11 Moderate comments (owner).** As the owner, I remove or hide a comment.

- AC: a removed comment disappears from the page; abusive users can be blocked.

**UC-12 Read in dark or light mode.** As a reader, I switch theme.

- AC: dark is the default; the choice is remembered.

## 6. Site map

- Home (landing page): `/`
- Story page: `/news/[slug]`
- All news and archive: `/news`
- Category page: `/category/[name]`
- Tag page: `/tag/[name]`
- Search: `/search`
- Newsletter: `/newsletter`
- About: `/about`
- Sign in and sign up: `/login`
- Account (optional): `/account`
- Legal: `/privacy`, `/terms`, `/comment-policy`
- Technical: `/rss.xml`, `/sitemap-index.xml`, `/robots.txt`, `/404`
- Owner area (later): `/studio`

## 7. Landing page (Home), section by section

Goal of the page: in 5 seconds a visitor understands what Stackwire is, sees fresh stories, and either reads or subscribes.

1. **Header.** Logo on the left, links (News, Categories, About), search icon, theme toggle, Sign in button. The header sticks to the top on scroll.
2. **Hero.** Headline with the tagline, one supporting sentence, primary button “Read the latest”, secondary button “Get the weekly digest”. A subtle wire line motif runs behind it.
3. **Featured story.** One large card for the most important story of the day with image, category tag, title, summary and reading time.
4. **Latest news.** A grid of 6 to 9 story cards with “See all news” link.
5. **Categories strip.** Clickable chips for each category with the number of stories.
6. **How Stackwire works.** Three short points: curated by a human, every story answers why it matters, join the discussion if you want.
7. **Newsletter call to action.** A short pitch, an email field and a subscribe button, with a privacy note.
8. **Discussion highlight (optional).** The 3 most commented stories this week.
9. **About teaser.** Two sentences about the author and a link to the About page.
10. **Footer.** Logo, navigation, legal links, RSS link, social links, copyright.

## 8. Page specifications

**Story page `/news/[slug]`**

- Sections: breadcrumb, category tag, title, meta row (date, reading time, author), summary box, body, “Why it matters” box, sources list, share buttons, previous and next story, related stories, comments, newsletter box.
- Data: all content fields from section 10.
- States: draft hidden, future date hidden, comments loading, comments empty (“Be the first to comment”).
- SEO: unique title and description, canonical URL, Open Graph image, structured data (NewsArticle).

**All news and archive `/news`**

- Sections: page title, filter chips, story list, pagination.
- Behavior: newest first, 12 stories per page.

**Category and tag pages**

- Sections: category title and short description, story list, pagination, related categories.

**Search `/search`**

- Sections: search field, instant results list, empty state with suggestions.
- Behavior: static search index built at deploy time.

**Newsletter `/newsletter`**

- Sections: benefit headline, what you get (frequency, format), email form, sample issue, privacy note, FAQ.
- States: success, already subscribed, invalid email, error.

**About `/about`**

- Sections: mission, who writes it, editorial principles (sources, corrections, independence), how to contact, how to suggest a story.

**Sign in and sign up `/login`**

- Sections: short explanation (“Optional: sign in to comment”), GitHub button, email magic link field, legal links.
- Rule: never shown as a wall in front of content.

**Account `/account` (version 1)**

- Sections: profile (display name, avatar), my comments, email preferences, delete my account.

**Owner area `/studio` (version 2)**

- Sections: story list with status, editor with preview, scheduling, comment moderation queue, basic analytics.
- Until then, the owner writes Markdown files directly.

**Legal pages**

- Privacy policy, terms, and comment policy, each as a simple text page.

**404 page**

- Friendly message, search field, link to latest news.

## 9. Feature specification and priorities

**MVP (must have)**

- Story publishing with Markdown and a content schema.
- Home, story, archive, category, tag, about and legal pages.
- Responsive design with dark mode by default.
- Newsletter sign-up form connected to a provider.
- RSS feed, sitemap, robots.txt, Open Graph images.
- Search.
- Comments through a ready-made tool (for example Giscus with GitHub login).
- Privacy-friendly analytics.

**Version 1 (should have)**

- Own account system with email magic link and GitHub login.
- Reactions to stories and comments.
- Weekly digest generated from the latest stories.
- Reading time, table of contents for long stories, related stories.
- Comment moderation tools.

**Version 2 (could have)**

- Studio area with editor, scheduling and analytics.
- Bookmarks (“save for later”) and reply notifications.
- Multiple authors, guest posts and a French translation.
- Public API and a dark/light share-image generator.

## 10. Content model and editorial rules

**Story fields (frontmatter)**

- `title`: string, 60 to 90 characters.
- `slug`: lowercase and hyphens, unique.
- `summary`: 1 to 2 sentences, up to 200 characters.
- `date`: publication date; `updated`: optional.
- `category`: one value from the fixed list.
- `tags`: 1 to 5 values.
- `author`: name of the author.
- `image`: cover image with alt text.
- `sources`: list of links to primary sources (required).
- `whyItMatters`: 1 to 3 sentences.
- `draft`: true or false.

**Story template (body)**

1. What happened (2 to 3 sentences).
2. Details (short, scannable).
3. Why it matters.
4. What to do or what to watch.
5. Sources.

**Categories (starting list, adjust to the niche)** Languages, Frameworks, AI and tools, Security, Cloud and DevOps, Open source, Industry.

**Editorial rules**

- Always link to the primary source.
- Separate facts from opinion and label opinion clearly.
- Publish corrections visibly with an “Updated” note.
- Target 3 to 5 stories per week, each readable in under 3 minutes.
- Never copy text from other sites; summarize in your own words and link.

## 11. Technical architecture

**Stack (recommended)**

- Framework: Astro with content collections and MDX for stories.
- Styling: CSS variables for design tokens; Tailwind CSS is optional.
- Interactivity: Astro islands (small React or vanilla components) only where needed, such as search, comments and theme toggle.
- Hosting: static hosting on Cloudflare Pages, Netlify or Vercel, connected to a Git repository so every push deploys. **\[To confirm\]**
- Search: Pagefind (static, no server).
- Newsletter: Buttondown, Beehiiv or a similar provider. **\[To confirm\]**
- Analytics: Plausible or Umami (no cookie banner needed).
- Comments, phase 1: Giscus (uses GitHub Discussions; needs a public repository). Phase 2: own system with a hosted database and auth such as Supabase.
- Images: Astro image optimization, WebP or AVIF.

**Suggested folder structure**

```
stackwire/
  src/
    content/news/        (one Markdown file per story)
    content.config.ts    (story schema)
    pages/               (index, news, category, tag, about, search, 404, rss)
    layouts/             (BaseLayout, StoryLayout)
    components/          (Header, Footer, StoryCard, CategoryChips, NewsletterForm, Comments, ThemeToggle)
    styles/              (tokens.css, global.css)
  public/                (favicon, logo files, og images)
  astro.config.mjs
```

**Data models for phase 2 (own comments)**

- User: id, email, display name, avatar, created date, role (reader, moderator, owner).
- Comment: id, story slug, user id, parent id (for replies), body, status (visible, hidden, pending), created and edited dates.
- Reaction: id, target type and id, user id, type.
- Subscriber: handled by the newsletter provider; the site stores nothing beyond the form.

**Security basics**

- Escape and sanitize all comment text; rate-limit posting; add spam protection (honeypot or a privacy-friendly captcha).
- Never store passwords (use magic link and OAuth).
- Keep secrets in environment variables, never in the repository.

## 12. Design system summary

**Logo.** S-shaped mark plus wordmark. Use the cyan-on-navy version by default; a navy version on cyan and a version on white also exist. Keep clear space around the mark of at least half its height, and do not stretch or recolor it.

**Colors**

- Deep Navy #1C1C28: primary background.
- Cyan #1EC1CB: accent, links, primary buttons.
- Midnight #2A2A3D: cards and surfaces.
- Mist #9A9AB0: muted text and borders.
- Ice #E6F8F9: light backgrounds.
- Contrast rule: text on cyan is always navy; on white backgrounds use a darker cyan (#0E8C95) for small text.

**Typography**

- Space Grotesk 600 and 700 for headings (H1 48, H2 32, H3 24).
- Inter 400 and 500 for body text at 16 px with line height 1.6.
- JetBrains Mono 500 for tags, dates, versions and code.

**Components and style**

- Corner radius 12 and 16 px; spacing on an 8 px grid.
- Icons: 2 px stroke with round caps.
- The “wire” motif (thin cyan lines with round nodes) separates sections.
- Buttons: primary (cyan with navy text), secondary (cyan outline), ghost.
- Tags: monospace, cyan text on a faint cyan background.
- Touch targets at least 44 px; visible focus rings.
- Motion: subtle (150 to 250 ms), respect the reduced-motion setting.

## 13. Non-functional requirements

- **Performance:** Largest Contentful Paint under 2 seconds on a mid-range phone; page weight under 300 KB for text pages.
- **Accessibility:** WCAG 2.2 AA, semantic HTML, keyboard navigation, alt text on images.
- **SEO:** clean URLs, sitemap, structured data, fast pages, unique meta tags.
- **Browser support:** the last 2 versions of Chrome, Safari, Firefox and Edge.
- **Reliability:** static site served by a CDN; the site stays readable even if comments or newsletter services are down.

## 14. Moderation, privacy and legal

- Publish a short comment policy: respectful, no spam, no harassment, no illegal content; the owner may remove comments and block users.
- Use privacy-friendly analytics; if cookies are added later, add a consent banner.
- Newsletter: double opt-in and one-click unsubscribe.
- Provide a privacy policy that lists every service that handles personal data, and a way for users to delete their account and data.
- Credit sources and respect copyright: short quotes and links only.

## 15. Roadmap

**Phase 0: Validation (weeks 1 to 4)**

- Choose the niche and tagline; register domain and social handles.
- Publish 8 to 12 stories; collect subscribers and feedback.
- Exit criteria: the decision rule in section 3 is met.

**Phase 1: MVP build (weeks 3 to 6, overlapping)**

- Set up the Astro project, tokens and layouts.
- Build Home, Story, Archive, Category, Tag, About, Newsletter and legal pages.
- Add search, RSS, sitemap, analytics, Giscus comments and SEO.
- Exit criteria: public launch on the real domain with Lighthouse 95 or more.

**Phase 2: Community (weeks 7 to 12)**

- Add own accounts, reactions, moderation tools and the account page.
- Send the weekly digest automatically.
- Exit criteria: steady weekly readers and active discussions on at least half of the stories.

**Phase 3: Growth (month 4 onward)**

- Studio area, scheduling, bookmarks, notifications.
- Guest posts, a second language, partnerships and sponsorship options.
- Exit criteria: defined with real data from earlier phases.

## 16. Build guide from zero

1. **Prepare.** Install Node.js (current LTS), Git and a code editor. Create a Git repository.
2. **Create the project.** Run `npm create astro@latest`, choose the empty template with TypeScript, then add MDX, sitemap and RSS with `npx astro add mdx sitemap`, and install `@astrojs/rss`.
3. **Add design tokens.** Create `src/styles/tokens.css` with the colors, fonts, radius and spacing from section 12; load the fonts.
4. **Define the content schema.** In `src/content.config.ts` describe the story fields from section 10 and add two sample stories.
5. **Build layouts and components.** BaseLayout (head, header, footer), StoryLayout, StoryCard, CategoryChips and ThemeToggle.
6. **Build pages in this order.** Home, story page, archive, category and tag pages, about, 404, legal.
7. **Add features.** Search with Pagefind, RSS feed, sitemap, Open Graph images, analytics, the newsletter form, then Giscus comments.
8. **Test.** Check mobile and desktop, keyboard navigation, Lighthouse scores, and the acceptance criteria in section 5.
9. **Deploy.** Connect the repository to the hosting provider, set the domain and HTTPS, and add environment variables.
10. **Launch and iterate.** Publish regularly, watch the metrics in section 2, and move on to Phase 2 only when Phase 1 targets are met.

## 17. Risks and mitigations

- **No consistent content.** Plan a weekly calendar and keep a backlog of 10 ideas.
- **No audience at launch.** Validate first and share in niche communities.
- **Too broad a topic.** Pick a niche and widen later.
- **Spam and toxic comments.** Start with a ready-made tool, add moderation and rate limits.
- **Over-building.** Ship the MVP first and keep accounts optional.
- **Legal and copyright issues.** Summarize, link to sources and keep quotes short.

## 18. Glossary

- **Astro:** a web framework that builds fast, mostly static sites.
- **Content collection:** Astro’s way to manage Markdown files with a defined schema.
- **Island:** a small interactive part inside an otherwise static page.
- **Frontmatter:** the data block at the top of a Markdown file.
- **Giscus:** a comment widget powered by GitHub Discussions.
- **Magic link:** passwordless login through a link sent by email.
- **Double opt-in:** the subscriber confirms their email before being added.
- **MVP:** the smallest version that delivers real value.
- **Wire motif:** the thin line with nodes used in the Stackwire brand.
