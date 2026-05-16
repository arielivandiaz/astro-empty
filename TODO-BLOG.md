# Blog — Production Checklist

Lista de tareas priorizadas para dejar el sistema de blog production-ready.

---

## 🔴 P0 — Bloqueante para lanzar

- [ ] **Reemplazar contenido de ejemplo** — Los JSON tienen `404.svg` como imagen y textos placeholder en `src/data/blog.en.json` y `blog.es.json`
- [ ] **Imágenes reales para los posts** — La hero image actual apunta a `/images/404.svg`
- [x] **Completar `src/config/seo.json`** — Actualizado con datos reales: `base_url`, `siteName`, `jsonLd.publisher` (Person), `sameAs` con perfiles sociales. Twitter/X vacío (sin cuenta)
- [x] **`<html lang>` del blog home** — Corregido en `src/pages/blog/index.astro` y `src/pages/[lang]/blog/index.astro`
- [ ] **Sitemap automático** — Instalar `@astrojs/sitemap` y configurarlo en `astro.config` — Google no indexa correctamente sin él
- [x] **Página 404 personalizada** — `BlogNotFound.astro` con countdown de 3s y redirect automático al blog home

---

## 🟠 P1 — Importante antes de lanzar

- [x] **RSS Feed** — `/rss.xml` (EN) y `/es/rss.xml` (ES) con autodiscovery en `<head>`
- [x] **OG Image dinámica por post** — `astro-og-canvas` genera una imagen 1200x630 por post con gradiente azul, título y descripción
- [ ] **Optimización de imágenes** — Reemplazar `<img>` por el componente `<Image>` de Astro para generar WebP/AVIF automáticamente y mejorar Core Web Vitals
- [ ] **Reading time real** — `src/lib/utils/readingTime.ts` ya existe — conectarlo al `contentHtml` de cada post en lugar de usar el valor manual del JSON
- [ ] **`robots.txt`** — Crear `/public/robots.txt` con la directiva `Sitemap:` apuntando al sitemap generado
- [ ] **Fechas formateadas por idioma** — `dateFormatted` es un string manual en el JSON — calcularlo dinámicamente con `Intl.DateTimeFormat` a partir de `datePublished`

---

## 🟡 P2 — Post-lanzamiento temprano

- [ ] **Paginación en blog home** — Si el blog crece, el grid se vuelve muy largo — implementar paginación o carga incremental
- [ ] **Páginas de tags** — Rutas `/blog/tag/[tag]` para cada etiqueta — mejora SEO long-tail y la navegación por categorías
- [ ] **Posts relacionados dinámicos** — Hoy son hardcodeados en el JSON — calcularlos automáticamente por tags compartidas en tiempo de build
- [ ] **Persistencia del modo noche con View Transitions** — Con `<ViewTransitions />` activo el atributo `data-night` en `<html>` se puede perder al navegar — restaurarlo en el evento `astro:after-swap`
- [ ] **Breadcrumbs** — `Blog > Sección > Título del post` — útil para SEO (rich results) y para la navegación del usuario
- [ ] **Syntax highlighting** — Si habrá posts con bloques de código, integrar Shiki (viene incluido con Astro) en el pipeline de `contentHtml`

---

## 🟢 P3 — Iteración a largo plazo

- [ ] **Table of contents automática** — Generar un índice de secciones para posts largos a partir de los headings del contenido
- [ ] **Botones de compartir** — X (Twitter), LinkedIn, WhatsApp — añadir en `BlogEntryFooter` o como componente separado
- [ ] **Sistema de comentarios** — Giscus (basado en GitHub Discussions) es la opción más limpia para Astro estático
- [ ] **Newsletter / formulario de suscripción** — Integrar con Mailchimp, ConvertKit u otro proveedor
- [ ] **Auditoría de accesibilidad** — Navegación por teclado, lectores de pantalla, ratios de contraste (WCAG AA)
- [ ] **Auditoría Lighthouse** — Revisar Core Web Vitals (LCP, CLS, INP) antes de indexar en Google
- [ ] **Conectar Analytics** — Rellenar `googleTagManagerId` o `googleAnalyticsId` en `src/config/seo.json`

---

## Orden recomendado

```
P0 completo → P1 (items RSS + OG image + reading time) → lanzar → iterar P2 y P3
```

Los ítems con mayor impacto SEO inmediato son:
- `seo.json` completo (P0)
- Sitemap (P0)
- OG Image dinámica (P1)
- Reading time real (P1)
