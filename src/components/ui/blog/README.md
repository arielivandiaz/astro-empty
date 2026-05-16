# Índice — blog

Referencia rápida de piezas del blog: componentes UI, layout, página de inicio, rutas, datos y estilos.

---

## Layout

| Archivo | Descripción |
|--------|-------------|
| `src/components/layout/BlogLayout.astro` | Envuelve una entrada: hero opcional (texto o `BlogHero` con imagen), área principal con `<slot />`, y pie con datos del footer según idioma (`blog-home.*.json`). |

---

## Página compuesta (home del blog)

| Archivo | Descripción |
|--------|-------------|
| `src/components/pages/blog/BlogHomePage.astro` | Home del blog: sección oscura con `BlogThemeToggle` + `BlogHero`, bloque blanco con `BlogHomeSearch`, y `BlogHomeFooter` alimentado por JSON. |

---

## Componentes UI (`src/components/ui/blog/`)

| Archivo | Descripción |
|--------|-------------|
| `BlogHero.astro` | Bloque hero reutilizable: título, subtítulo, etiqueta opcional, CTA opcional e imagen opcional (modo con/sin imagen). |
| `BlogHomeHero.astro` | Cabecera tipográfica simple (título, descripción, label); alternativa ligera a `BlogHero`; la home actual usa `BlogHero`. |
| `BlogHomeSearch.astro` | Listado de artículos con búsqueda y filtro por tags; renderiza `BlogPostCard` por cada post. |
| `BlogPostCard.astro` | Tarjeta de artículo (imagen, metadatos, tags, enlace a `/{lang}/blog/{slug}`). |
| `BlogHomeFooter.astro` | Pie de marketing del blog: marca, columnas de enlaces, redes y copyright. |
| `BlogThemeToggle.astro` | Botón claro/oscuro con `localStorage` y script de cliente (sin props). |
| `BlogHeader.astro` | Cabecera mínima de entrada: `h1` + subtítulo opcional. |
| `BlogBody.astro` | Cuerpo del post: un `<article>` con HTML inyectado vía `set:html`. |
| `BlogImage.astro` | Figura con imagen lazy, caption opcional y clases opcionales. |
| `AuthorCard.astro` | Tarjeta lateral de autor: avatar, nombre, rol, bio y enlace opcional. |
| `TagsAndRelated.astro` | Sección de etiquetas (`TagLink[]`) y artículos relacionados (`RelatedPostLink[]`). |
| `BlogEntryFooter.astro` | Pie de entrada: `AuthorCard` + texto final y CTA opcionales. |

---

## Rutas (`src/pages/`)

| Archivo | Descripción |
|--------|-------------|
| `blog/index.astro` | Home en inglés sin prefijo de idioma; usa `BlogHomePage` + `blog-home.en.json`. |
| `blog/[slug].astro` | Entrada en inglés; `getStaticPaths` desde `blog.en.json`. |
| `[lang]/blog/index.astro` | Home por idioma (`en` / `es`); elige `blog-home.en.json` o `blog-home.es.json`. |
| `[lang]/blog/[slug].astro` | Entrada por idioma; datos desde `blog.en.json` o `blog.es.json`. |

---

## Datos (`src/data/`)

| Archivo | Descripción |
|--------|-------------|
| `blog-home.en.json` / `blog-home.es.json` | Textos y lista de posts para la home (hero, búsqueda, footer, `posts` para tarjetas). |
| `blog.en.json` / `blog.es.json` | Posts completos: HTML, autor, tags, relacionados, labels y footer de entrada. |

---

## Estilos (`src/styles/pages/`)

| Archivo | Descripción |
|--------|-------------|
| `blog.css` | Estilos de layout de entrada y piezas compartidas con `BlogLayout` / artículo. |
| `blog-home.css` | Estilos de la home oscura/clara, tarjetas, búsqueda y tema. |

---

## Dependencias útiles

- `src/lib/languages.ts` — helpers `getContentForLang`, `getStaticPathsForLang`, etc., usados en rutas y `BlogLayout`.
