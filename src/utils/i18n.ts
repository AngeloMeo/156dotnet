// src/utils/i18n.ts
export type Lang = 'it' | 'en';

export const DEFAULT_LANG: Lang = 'it';
export const SUPPORTED_LANGS: Lang[] = ['it', 'en'];

/**
 * Determine the active language from a URL or pathname.
 */
export function getLangFromUrl(url: URL | string): Lang {
  const pathname = typeof url === 'string' ? url : url.pathname;
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return 'en';
  }
  return 'it';
}

/**
 * Remove the /en locale prefix from a pathname to get the base route path.
 */
export function stripLocalePrefix(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') {
    return '/';
  }
  if (pathname.startsWith('/en/')) {
    return pathname.slice(3) || '/';
  }
  return pathname || '/';
}

/**
 * Build a localized path for the given target language.
 * Italian ('it') lives at root '/', English ('en') lives under '/en/...'.
 */
export function getLocalizedPath(path: string, lang: Lang): string {
  if (!path) return lang === 'en' ? '/en/' : '/';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const hashIndex = path.indexOf('#');
  const queryIndex = path.indexOf('?');
  const splitIndex =
    hashIndex !== -1 && queryIndex !== -1
      ? Math.min(hashIndex, queryIndex)
      : Math.max(hashIndex, queryIndex);

  const rawPathname = splitIndex !== -1 ? path.slice(0, splitIndex) : path;
  const suffix = splitIndex !== -1 ? path.slice(splitIndex) : '';

  const normalized = rawPathname.startsWith('/') ? rawPathname : `/${rawPathname}`;
  const basePath = stripLocalePrefix(normalized);

  if (lang === 'it') {
    return `${basePath}${suffix}`;
  }

  if (basePath === '/') {
    return `/en/${suffix}`;
  }
  return `/en${basePath}${suffix}`;
}

/**
 * Get the equivalent sibling route in the other language.
 */
export function getOtherLang(lang: Lang): Lang {
  return lang === 'it' ? 'en' : 'it';
}

/**
 * Pick the localized string/value based on active language.
 */
export function t<T>(lang: Lang, it: T, en: T): T {
  return lang === 'en' ? en : it;
}
