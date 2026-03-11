/**
 * Helpers reutilizables para rutas con [lang].
 * Uso: export getStaticPaths desde el helper y getContentForLang para elegir el contenido.
 */

export const SUPPORTED_LANGUAGES = ["en", "es"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

const DEFAULT_LANGUAGE: Language = "en";

/** Genera getStaticPaths para páginas bajo [lang] (ej. /en, /es). */
export function getStaticPathsForLang() {
  return SUPPORTED_LANGUAGES.map((lang) => ({ params: { lang } }));
}

/**
 * Devuelve el contenido para el idioma actual.
 * @param lang - Parámetro de ruta (Astro.params.lang)
 * @param contents - Objeto con contenido por idioma { en: contentEn, es: contentEs }
 * @returns Contenido del idioma o el por defecto (en)
 */
export function getContentForLang<T>(
  lang: string | undefined,
  contents: Partial<Record<Language, T>> & { en: T }
): T {
  const isValid = lang && SUPPORTED_LANGUAGES.indexOf(lang as Language) !== -1;
  const language = (isValid ? lang : DEFAULT_LANGUAGE) as Language;
  return contents[language] ?? contents.en;
}
