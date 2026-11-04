export type Lang = 'es' | 'en' | 'pt';

export type HreflangAlternate = { hreflang: string; href: string };

export type LangMeta = {
  /** hreflang value used in <link rel="alternate"> */
  hreflang: string;
  /** value used in the <html lang> attribute */
  htmlLang: string;
  /** value used in og:locale */
  ogLocale: string;
  /** root path of this language version */
  home: string;
  /** human-readable language name, used in the language switcher */
  label: string;
  /** short value for formatting dates and numbers */
  locale: string;
};

export const langMeta: Record<Lang, LangMeta> = {
  es: { hreflang: 'es-CL', htmlLang: 'es-CL', ogLocale: 'es_CL', home: '/', label: 'Español', locale: 'es-CL' },
  en: { hreflang: 'en', htmlLang: 'en', ogLocale: 'en_US', home: '/en/', label: 'English', locale: 'en-US' },
  pt: { hreflang: 'pt-BR', htmlLang: 'pt-BR', ogLocale: 'pt_BR', home: '/pt/', label: 'Português', locale: 'pt-BR' }
};

export const langs: Lang[] = ['es', 'en', 'pt'];

/** True when the value is one of the supported languages. */
export function isLang(value: string): value is Lang {
  return value === 'es' || value === 'en' || value === 'pt';
}

export type LangLink = { lang: Lang; href: string; label: string };

/**
 * Build the language switcher links for a page that exists in one or more
 * languages. `paths` maps a language to its path (e.g. { es: '/ubicacion/', en: '/en/location/' }).
 * The returned list preserves the canonical language order (es, en, pt).
 */
export function buildLangLinks(paths: Partial<Record<Lang, string>>): LangLink[] {
  return langs
    .filter((lang) => Boolean(paths[lang]))
    .map((lang) => ({ lang, href: paths[lang] as string, label: langMeta[lang].label }));
}

/**
 * Build hreflang alternate link declarations for a page that exists in one or
 * more languages. `paths` maps a language to its path (e.g. { es: '/', en: '/en/' }).
 * An `x-default` entry is appended pointing at the Spanish (default) path.
 */
export function buildAlternates(siteUrl: string, paths: Partial<Record<Lang, string>>): HreflangAlternate[] {
  const base = siteUrl.replace(/\/$/, '');
  const list: HreflangAlternate[] = langs
    .filter((lang) => Boolean(paths[lang]))
    .map((lang) => ({ hreflang: langMeta[lang].hreflang, href: base + (paths[lang] as string) }));
  const xDefault = paths.es ?? paths.en ?? paths.pt ?? '/';
  list.push({ hreflang: 'x-default', href: base + xDefault });
  return list;
}
