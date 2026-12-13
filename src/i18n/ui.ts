import type { Locale } from './config';

const en = {
  'site.title': 'Stackwire — Dev news, wired.',
  'site.tagline': 'Dev news, wired.',
  'site.description':
    'Hand-picked dev news. Each story reads in about a minute: what happened, why it matters, and a link to the primary source.',

  'nav.news': 'News',
  'nav.categories': 'Topics',
  'nav.newsletter': 'Newsletter',
  'nav.about': 'About',
  'nav.search': 'Search',

  'a11y.skipToContent': 'Skip to content',
  'a11y.home': 'Stackwire home',
  'a11y.mainNav': 'Main navigation',
  'a11y.footerNav': 'Footer navigation',
  'a11y.languageSwitcher': 'Language',
  'a11y.search': 'Search stories',
  'a11y.closeSearch': 'Close search',
  'a11y.searchResults': 'Search results',
  'a11y.external': 'opens in a new tab',

  'search.title': 'Search Stackwire',
  'search.placeholder': 'Search stories, topics, tools…',
  'search.hint': 'Type to search every dispatch. Press Esc to close.',
  'search.noResults': 'No stories match "{query}".',
  'search.result': '1 story',
  'search.results': '{count} stories',
  'search.open': 'Search',
  'search.shortcut': '⌘K',
  'search.loading': 'Loading stories…',
  'search.all': 'Latest dispatches',
  'search.inputLabel': 'Search stories',
  'search.error': 'Search is empty.',

  'language.switchTo': 'Switch to {language}',

  'theme.toLight': 'Switch to light theme',
  'theme.toDark': 'Switch to dark theme',

  'home.heroLead': 'Know what changed in dev,',
  'home.heroAccent': 'and what to do about it.',
  'home.kicker': 'Curated by a human',
  'home.kickerMeta': 'Every weekday',
  'home.heroSupport':
    'Hand-picked dev news. Each story reads in about a minute: what happened, why it matters, and a link to the primary source.',
  'home.trustPill': 'Hand-picked by a human · new stories every weekday',
  'home.readLatest': 'Read the latest stories',
  'home.orReadLatest': 'or read the latest stories',
  'home.getDigest': "Get Thursday's brief",
  'home.latestBadge': 'Latest',
  'home.latestDismiss': 'Dismiss',
  'home.latestView': 'View the news',
  'home.featuredSource': 'via {source}',
  'home.readStory': 'Read the story',
  'home.whatHappened': 'What happened',
  'home.whatNext': 'What to watch',
  'home.featuredBy': 'By {author}',
  'home.filterLabel': 'Browse by topic',
  'home.filterAll': 'All',
  'home.allNews': 'All news',
  'home.allTopics': 'All topics',

  'home.featured': 'Featured story',
  'home.featuredWhy': 'Why it matters',
  'home.featuredTopics': 'Topics',
  'home.wireLabel': 'The wire',
  'home.wirePause': 'Pause the wire',
  'home.wirePlay': 'Play the wire',

  'home.latest': 'Latest news',
  'home.latestIntro': 'The stories worth your attention this week.',

  'home.categories': 'Browse by category',
  'home.categoriesIntro':
    'Every dispatch is filed under one topic. Pick the thread you want to follow.',

  'home.topicPage': 'Topic page',

  'how.title': 'How Stackwire works',
  'how.subtitle':
    'Three steps between the noise and a dispatch worth your time.',
  'how.s1t': 'Step 1: Curated by a human',
  'how.a1':
    'Release notes, postmortems and changelogs. One editor reads them, picks the few that change how you work, and links every pick to its primary source.',
  'how.s2t': 'Step 2: Every story says why it matters',
  'how.a2':
    'What happened, why it matters, what to watch next. Three short answers, no filler, about a minute to read.',
  'how.s3t': 'Step 3: Push back, ask, add what you know',
  'how.a3':
    'Accounts are optional and only needed to comment. Disagree well, ask questions, share what you learned.',
  'how.note': 'A five-minute read, every Thursday',
  'how.scr.rn': 'Release notes',
  'how.scr.pm': 'Postmortems',
  'how.scr.cl': 'Changelogs',
  'how.scr.src': 'Sources',
  'how.mock.storyTitle': 'Build times are a product decision',
  'how.mock.happenedLine': '40-min CI queues',
  'how.mock.whyLine': 'Fewer deploys',
  'how.mock.watchLine': 'v6 migration guide',
  'how.mock.via': 'via astro.build',
  'how.mock.comment': 'Does this hold for monorepos?',
  'how.mock.reply': 'Mostly. Cache hit rate matters more.',
  'how.mock.input': 'Add your take…',

  'home.newsletterTitle': 'Want the week in dev news in five minutes?',
  'home.newsletterBody':
    'One email every Thursday: the few stories that changed how developers work, each with why it matters and a link to the source. Free, no sponsors, one-click unsubscribe.',
  'home.newsletterProof': 'Read the latest stories',
  'home.newsletterMicro':
    "We'll email you to confirm first. Your address is never sold.",

  'about.title': 'One developer. A sharp filter.',
  'about.intro':
    'Stackwire is a small, hand-built dev news desk. It reads the release notes, postmortems and changelogs, then keeps only the items that change how you work.',
  'about.howTitle': 'How stories are chosen',
  'about.howBody':
    'Every story starts with a primary source: a release note, a changelog, a postmortem or a public discussion. If the claim cannot be checked, it does not run. Each item answers three questions: what happened, why it matters and what to watch next.',
  'about.sourcesTitle': 'Sources and evidence',
  'about.sourcesBody':
    'Stackwire only stories that can be verified against a primary source. Each dispatch answers three questions: what happened, why it matters, and what to watch next. Claims that cannot be checked are excluded.',
  'about.privacyTitle': 'Privacy and analytics',
  'about.privacyBody':
    'There are no analytics scripts, cookies or ad networks on this site. The newsletter provider is not connected yet; when it is, your address will be used only for the digest and you can leave in one click.',
  'about.feedTitle': 'Follow without email',
  'about.feedBody':
    'Every dispatch is available in the RSS feed, in English and French chrome. No account, no tracking, no algorithm.',
  'about.back': 'Back to the homepage',

  'category.Languages': 'Languages',
  'category.Frameworks': 'Frameworks',
  'category.AI and tools': 'AI and tools',
  'category.Security': 'Security',
  'category.Cloud and DevOps': 'Cloud and DevOps',
  'category.Open source': 'Open source',
  'category.Industry': 'Industry',

  'story.readingTime': '{minutes} min read',
  'story.readingTimeShort': '{minutes} min',
  'story.back': 'All news',
  'story.sources': 'Primary sources',
  'story.topics': 'Topics',
  'story.by': 'By {author}',
  'story.updated': 'Updated {date}',
  'story.readMore': 'Read the story',
  'story.more': 'More stories',
  'story.via': 'via',

  'topics.title': 'Topics',
  'topics.intro':
    'Every dispatch is filed under one topic. Pick the thread you want to follow.',
  'topics.back': 'All topics',
  'topics.countOne': '1 story',
  'topics.countMany': '{count} stories',
  'topics.empty': 'No stories in this topic yet.',
  'topics.latest': 'Latest dispatch',

  'news.title': 'News',
  'news.intro': 'Everything on the wire.',
  'news.filterAll': 'View all',
  'news.featured': 'Featured',
  'news.by': 'Written by {author}',
  'news.published': 'Published on {date}',
  'news.fileUnder': 'File under {category}',
  'news.sortBy': 'Sort',
  'news.sortMostRecent': 'Most recent',
  'news.sortOldest': 'Oldest',
  'news.loadMore': 'Load more stories',
  'news.emptyState': 'No stories match the current filters.',
  'news.backToAll': 'Back to all',
  'news.results': '{count} stories',

  'newsletter.emailLabel': 'Email address',
  'newsletter.emailPlaceholder': 'you@example.com',
  'newsletter.button': 'Subscribe',
  'newsletter.notConnected':
    'The newsletter provider is not connected yet. Nothing was sent.',
  'newsletter.invalid': 'Enter a valid email address.',
  'newsletter.privacy': 'Your address is only used to send the digest.',

  'footer.tagline': 'Dev news, wired.',
  'footer.sections': 'Sections',
  'footer.finePrint': 'The fine print',
  'footer.rss': 'RSS feed',
  'footer.sitemap': 'Sitemap',
  'footer.backToTop': 'Back to top',
  'footer.builtWith': 'Built with Astro.',
  'footer.noTracking': 'No tracking. No ads. No noise.',
  'footer.copyright': '© {year} Stackwire. All rights reserved.',
};

const fr: UIStrings = {
  'site.title': 'Stackwire — L’actu dev, sans le bruit.',
  'site.tagline': 'L’actu dev, sans le bruit.',
  'site.description':
    'Des brèves choisies à la main, lues en une minute : ce qui s’est passé, pourquoi ça compte, et le lien vers la source.',

  'nav.news': 'Actualités',
  'nav.categories': 'Sujets',
  'nav.newsletter': 'Infolettre',
  'nav.about': 'À propos',
  'nav.search': 'Rechercher',

  'a11y.skipToContent': 'Aller au contenu',
  'a11y.home': 'Accueil Stackwire',
  'a11y.mainNav': 'Navigation principale',
  'a11y.footerNav': 'Navigation de pied de page',
  'a11y.languageSwitcher': 'Langue',
  'a11y.search': 'Rechercher les actualités',
  'a11y.closeSearch': 'Fermer la recherche',
  'a11y.searchResults': 'Résultats de recherche',
  'a11y.external': 's’ouvre dans un nouvel onglet',

  'search.title': 'Rechercher dans Stackwire',
  'search.placeholder': 'Rechercher une brève, un sujet, un outil…',
  'search.hint': 'Tapez pour chercher dans toutes les brèves. Échap pour fermer.',
  'search.noResults': 'Aucune brève ne correspond à "{query}".',
  'search.result': '1 brève',
  'search.results': '{count} brèves',
  'search.open': 'Rechercher',
  'search.shortcut': '⌘K',
  'search.loading': 'Chargement des brèves…',
  'search.all': 'Dernières brèves',
  'search.inputLabel': 'Rechercher une brève',
  'search.error': 'La recherche est vide.',

  'language.switchTo': 'Passer en {language}',

  'theme.toLight': 'Passer en thème clair',
  'theme.toDark': 'Passer en thème sombre',

  'home.heroLead': 'Sachez ce qui change côté dev,',
  'home.heroAccent': 'et quoi en faire.',
  'home.kicker': 'Choisi à la main',
  'home.kickerMeta': 'Chaque jour ouvré',
  'home.heroSupport':
    'Des brèves choisies à la main, lues en une minute : ce qui s’est passé, pourquoi ça compte, et le lien vers la source.',
  'home.trustPill': 'Choisi à la main · nouvelles brèves chaque jour ouvré',
  'home.readLatest': 'Lire les dernières brèves',
  'home.orReadLatest': 'ou lire les dernières brèves',
  'home.getDigest': 'Recevoir le récap du jeudi',
  'home.latestBadge': 'Dernier',
  'home.latestDismiss': 'Ignorer',
  'home.latestView': 'Voir la brève',
  'home.featuredSource': 'via {source}',
  'home.readStory': 'Lire l\'article',
  'home.whatHappened': 'Ce qui s\'est passé',
  'home.whatNext': 'À surveiller',
  'home.featuredBy': 'Par {author}',
  'home.filterLabel': 'Parcourir par sujet',
  'home.filterAll': 'Tout',
  'home.allNews': 'Toutes les brèves',
  'home.allTopics': 'Tous les sujets',

  'home.featured': 'Brève à la une',
  'home.featuredWhy': 'Pourquoi ça compte',
  'home.featuredTopics': 'Sujets',
  'home.wireLabel': 'Le fil',
  'home.wirePause': 'Mettre en pause le fil',
  'home.wirePlay': 'Jouer sur le fil',

  'home.latest': 'Actualités',
  'home.latestIntro': 'Les brèves qui valent votre attention cette semaine.',

  'home.categories': 'Parcourir par catégorie',
  'home.categoriesIntro':
    'Chaque brève est classée sous un sujet. Choisissez le fil que vous voulez suivre.',

  'home.topicPage': 'Page sujet',

  'how.title': 'Comment fonctionne Stackwire',
  'how.subtitle':
    'Trois étapes entre le bruit et une brève qui vaut votre temps.',
  'how.s1t': 'Étape 1\u202F: Sélectionné par un humain',
  'how.a1':
    'Notes de version, postmortems, changelogs. Un éditeur les lit, retient les rares qui changent votre façon de travailler et lie chaque brève à sa source.',
  'how.s2t': 'Étape 2\u202F: Chaque brève dit pourquoi elle compte',
  'how.a2':
    'Ce qui s’est passé, pourquoi ça compte, quoi surveiller ensuite. Trois réponses courtes, sans remplissage, environ une minute de lecture.',
  'how.s3t': 'Étape 3\u202F: Contredisez, posez vos questions, ajoutez ce que vous savez',
  'how.a3':
    'Les comptes sont facultatifs, uniquement pour commenter. Débattez avec respect, posez vos questions, partagez ce que vous avez appris.',
  'how.note': 'Cinq minutes de lecture, chaque jeudi',
  'how.scr.rn': 'Notes de version',
  'how.scr.pm': 'Postmortems',
  'how.scr.cl': 'Changelogs',
  'how.scr.src': 'Sources',
  'how.mock.storyTitle': 'Les temps de build, un argument produit',
  'how.mock.happenedLine': '40 min de file CI',
  'how.mock.whyLine': 'Moins de déploiements',
  'how.mock.watchLine': 'Guide de migration v6',
  'how.mock.via': 'via astro.build',
  'how.mock.comment': 'Ça tient aussi pour les monorepos\u202F?',
  'how.mock.reply': 'En grande partie. Le taux de cache compte plus.',
  'how.mock.input': 'Ajoutez votre avis…',

  'home.newsletterTitle': 'Envie de la semaine dev en cinq minutes ?',
  'home.newsletterBody':
    'Un e-mail chaque jeudi : les rares brèves qui changent la façon de travailler des développeurs, chacune avec pourquoi ça compte et le lien vers la source. Gratuit, sans sponsor, désabonnement en un clic.',
  'home.newsletterProof': 'Lire les dernières brèves',
  'home.newsletterMicro':
    'Nous vous écrirons d’abord pour confirmer. Votre adresse n’est jamais revendue.',

  'about.title': 'Un développeur. Un filtre exigeant.',
  'about.intro':
    'Stackwire est un petit carnet de nouvelles fait main par un développeur. Il lit les notes de version, les postmortems et les changelogs, puis ne conserve que les éléments qui changent votre façon de travailler.',
  'about.howTitle': 'Comment sont choisis les récits',
  'about.howBody':
    'Chaque récit commence avec une source primaire : une note de version, un changelog, un postmortem ou une discussion publique. Si l’affirmation ne peut être vérifiée, elle ne passe pas. Chaque item répond à trois questions : ce qui s’est passé, pourquoi ça compte et quoi surveiller ensuite.',
  'about.sourcesTitle': 'Sources et preuves',
  'about.sourcesBody':
    'Stackwire ne garde que les brèves vérifiables contre une source primaire. Chaque brève répond à trois questions : ce qui s’est passé, pourquoi ça compte et quoi surveiller ensuite. Les affirmations non vérifiables sont exclues.',
  'about.privacyTitle': 'Confidentialité et mesure d\'audience',
  'about.privacyBody':
    'Il n\'y a aucun script d\'analyse, aucun cookie ni réseau publicitaire sur ce site. Le fournisseur d\'infolettre n\'est pas connecté encore ; lorsqu\'il le sera, votre adresse sera utilisée uniquement pour le récap et vous pouvez partir en un clic.',
  'about.feedTitle': 'S’abonner sans e-mail',
  'about.feedBody':
    'Chaque dispatch est disponible dans le flux RSS, en chrome anglais et français. Aucun compte, aucune traçabilité, aucun algorithme.',
  'about.back': 'Retour à la page d\'accueil',

  'category.Languages': 'Langages',
  'category.Frameworks': 'Frameworks',
  'category.AI and tools': 'IA et outils',
  'category.Security': 'Sécurité',
  'category.Cloud and DevOps': 'Cloud et DevOps',
  'category.Open source': 'Open source',
  'category.Industry': 'Industrie',

  'story.readingTime': '{minutes} min de lecture',
  'story.readingTimeShort': '{minutes} min',
  'story.back': 'Toutes les brèves',
  'story.sources': 'Sources primaires',
  'story.topics': 'Sujets',
  'story.by': 'Par {author}',
  'story.updated': 'Mis à jour le {date}',
  'story.readMore': "Lire l'article",
  'story.more': 'Plus de brèves',
  'story.via': 'via',

  'topics.title': 'Sujets',
  'topics.intro':
    'Chaque brève est classée sous un sujet. Choisissez le fil que vous voulez suivre.',
  'topics.back': 'Tous les sujets',
  'topics.countOne': '1 brève',
  'topics.countMany': '{count} brèves',
  'topics.empty': 'Aucune brève dans ce sujet pour le moment.',
  'topics.latest': 'Dernière brève',

  'news.title': 'Actualités',
  'news.intro': 'Tout ce qui est sur le fil.',
  'news.filterAll': 'Tout afficher',
  'news.featured': 'À la une',
  'news.by': 'Écrit par {author}',
  'news.published': 'Publié le {date}',
  'news.fileUnder': 'Classé sous {category}',
  'news.sortBy': 'Trier',
  'news.sortMostRecent': 'Plus récentes',
  'news.sortOldest': 'Plus anciennes',
  'news.loadMore': 'Charger plus de brèves',
  'news.emptyState': 'Aucune brève ne correspond aux filtres actuels.',
  'news.backToAll': 'Tout afficher',
  'news.results': '{count} brèves',

  'newsletter.emailLabel': 'Adresse e-mail',
  'newsletter.emailPlaceholder': 'vous@exemple.fr',
  'newsletter.button': "S'abonner",
  'newsletter.notConnected':
    "Le fournisseur d'infolettre n'est pas encore connecté. Rien n'a été envoyé.",
  'newsletter.invalid': 'Saisissez une adresse e-mail valide.',
  'newsletter.privacy': 'Votre adresse sert uniquement à envoyer le récap.',

  'footer.tagline': 'L’actu dev, sans le bruit.',
  'footer.sections': 'Sections',
  'footer.finePrint': 'Les petites lignes',
  'footer.rss': 'Flux RSS',
  'footer.sitemap': 'Plan du site',
  'footer.backToTop': 'Haut de page',
  'footer.builtWith': 'Construit avec Astro.',
  'footer.noTracking': 'Aucun pistage. Aucune pub. Aucun bruit.',
  'footer.copyright': '© {year} Stackwire. Tous droits réservés.',
};

export type UIStrings = typeof en;

export const ui: Record<Locale, UIStrings> = { en, fr };
