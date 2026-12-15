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

const dictionaries: Record<Lang, Record<string, string>> = { es, en, pt };

export function isLang(value: string): value is Lang {
  return (languages as readonly string[]).includes(value);
}

// Traduce una clave al idioma dado, con fallback al idioma por defecto y,
// en último caso, a la propia clave. El helper completo llega en el paso 2.
export function t(lang: Lang, key: string): string {
  return dictionaries[lang][key] ?? dictionaries[defaultLang][key] ?? key;
}
