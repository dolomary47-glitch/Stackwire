import {
  defaultLocale,
  isLocale,
  localeNames,
  locales,
  type Locale,
} from './config';
import { ui, type UIStrings } from './ui';

export type Translate = (
  key: keyof UIStrings,
  params?: Record<string, string | number>,
) => string;

/**
 * Reads the locale from the first path segment.
 * `/fr/news` → `fr`, `/news` → `en`.
 */
export function getLocaleFromUrl(url: URL): Locale {
  const firstSegment = url.pathname.split('/').filter(Boolean)[0];
  return isLocale(firstSegment) ? firstSegment : defaultLocale;
}

/**
 * Returns a translate function bound to the given locale.
 * Missing keys fall back to English, then to the key itself.
 */
export function useTranslations(locale: Locale): Translate {
  const dictionary = ui[locale] ?? ui[defaultLocale];

  return (key, params) => {
    let value: string = dictionary[key] ?? ui[defaultLocale][key] ?? key;

    if (params) {
      for (const [name, replacement] of Object.entries(params)) {
        value = value.replaceAll(`{${name}}`, String(replacement));
      }
    }

    return value;
  };
}

/**
 * Prefixes a path for the given locale, stripping any existing locale prefix.
 * Idempotent, and preserves query strings and hashes.
 */
export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(normalized, 'https://stackwire.local');
  const segments = url.pathname.split('/').filter(Boolean);

  if (isLocale(segments[0])) {
    segments.shift();
  }

  const stripped = `/${segments.join('/')}`;
  let pathname: string;

  if (locale === defaultLocale) {
    pathname = stripped;
  } else if (stripped === '/') {
    pathname = `/${locale}/`;
  } else {
    pathname = `/${locale}${stripped}`;
  }

  // Static routes are emitted as directories; keep internal links and
  // canonical/hreflang URLs on the same trailing-slash form.
  if (!pathname.endsWith('/') && !/\/[^/]+\.[^/]+$/.test(pathname)) {
    pathname = `${pathname}/`;
  }

  return `${pathname}${url.search}${url.hash}`;
}

/**
 * One path per locale, for `hreflang` tags and the language switcher.
 */
export function getAlternateLinks(pathname: string) {
  return locales.map((locale) => ({
    locale,
    path: localizePath(pathname, locale),
    label: localeNames[locale],
  }));
}
