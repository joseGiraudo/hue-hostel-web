import es from './es.json';
import en from './en.json';
import pt from './pt.json';

// Idiomas soportados. El primero es el idioma por defecto.
export const languages = ['es', 'en', 'pt'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'es';

// Valor de <html lang>: pt usa pt-BR (público mayoritariamente brasileño).
export const htmlLang: Record<Lang, string> = {
  es: 'es',
  en: 'en',
  pt: 'pt-BR',
};

// Las claves de interfaz se derivan del archivo por defecto (es.json): así
// t() solo acepta claves existentes y el build falla ante un typo.
export type TranslationKey = keyof typeof es;

const dictionaries: Record<Lang, Record<TranslationKey, string>> = { es, en, pt };

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (languages as readonly string[]).includes(value);
}

// Traduce una clave al idioma dado, con fallback al idioma por defecto.
export function t(lang: Lang, key: TranslationKey): string {
  return dictionaries[lang][key] ?? dictionaries[defaultLang][key];
}

// Versión "currificada" para usar dentro de un componente: const tr = useTranslations(lang).
export function useTranslations(lang: Lang) {
  return (key: TranslationKey): string => t(lang, key);
}

// Elige el idioma de un campo traducible `{ es, en, pt }` de las colecciones.
// Lo reutilizan las secciones al renderizar contenido (ver content.config.ts).
export function pickLocalized(value: Record<Lang, string>, lang: Lang): string {
  return value[lang];
}

// Idioma a partir de la URL (primer segmento del pathname). Como todas las
// rutas llevan prefijo, cae al idioma por defecto solo fuera de /es|en|pt/.
export function getLangFromUrl(url: URL): Lang {
  const segment = url.pathname.split('/')[1];
  return isLang(segment) ? segment : defaultLang;
}

// Devuelve el pathname actual pero en otro idioma, preservando el sub-camino.
// Útil para el selector de idioma y los hreflang. Ej.: /es/ -> /en/.
export function getLocalizedPath(url: URL, lang: Lang): string {
  const segments = url.pathname.split('/');
  segments[1] = lang;
  return segments.join('/');
}

// Pares { lang, path } para los 3 idiomas, para armar hreflang y el selector.
export function getAlternatePaths(url: URL): { lang: Lang; path: string }[] {
  return languages.map((lang) => ({ lang, path: getLocalizedPath(url, lang) }));
}
