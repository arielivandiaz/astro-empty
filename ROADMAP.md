# Roadmap — Base limpia para proyectos web

Este documento define los pasos para convertir este repo en una **base reutilizable**: mínimas dependencias, sin frameworks ni imports que aten el código a un sitio concreto, con la estructura y utilidades necesarias para arrancar cualquier web.

---

## Dos usos del proyecto

La base está pensada para dos tipos de producto, siempre generando **solo documentos estáticos** (HTML/CSS/JS), **sin levantar un servidor Node.js** para servir la web:

1. **Landing / blog con contenido estático**  
   Contenido pre-renderizado en build; se sirve desde cualquier host estático (Netlify, Vercel, S3, GitHub Pages, etc.).

2. **App que se comunica con un backend**  
   El frontend es estático; la lógica de negocio, sesiones y JWT viven en una API aparte. El navegador carga el HTML/JS y desde ahí se llaman a la API (login, datos, etc.). Las sesiones o tokens (JWT) los gestiona el backend (cookies httpOnly o respuesta con token); el sitio estático solo envía cookies o el token en las peticiones. No hace falta Node en el frontend.

**Inconveniente con la situación actual:** ninguno. La base solo genera estáticos; la auth (sesiones/JWT) es responsabilidad del backend y del código cliente que cada proyecto añada.

---

## Principios

- **Salida estática**: `output: "static"` en Astro. No adapter ni servidor Node para servir la web.
- **Mínimas librerías npm**: solo lo imprescindible; el resto se añade por proyecto (p. ej. React/MDX si hace falta blog o SPA).
- **Sin frameworks en el core**: Astro como base; React/Vue/etc. solo si un proyecto los necesita.
- **Código genérico**: sin referencias a marcas, dominios ni contenidos concretos; ejemplos sustituibles.
- **Estructura clara**: carpetas y convenciones que escalen a landing, blog o app con backend.

---

## Estado actual (ya hecho)

- [x] **Salida estática** (`output: "static"`): build genera HTML/CSS/JS en `dist/`, sin servidor Node
- [x] **Dependencias base (1.1)**: solo Astro en `package.json` y `astro.config.mjs`; eliminados React, MDX, sitemap, remark, shiki, marked, astro-font, AutoImport
- [x] Rutas dinámicas con `getStaticPaths()` en `[lang]/index.astro` para pre-renderizar `/en` y `/es`
- [x] Estructura de carpetas: `components/`, `config/`, `data/`, `lib/`, `pages/`, `styles/`
- [x] Contenido por idioma en JSON (`data/*.en.json`, `data/*.es.json`) sin librería i18n
- [x] Rutas por idioma: `/`, `/en`, `/es` con `[lang]/index.astro`
- [x] Layout base (`Base.astro`) con slot
- [x] SEO y GTM con imports directos a `config/seo.json` (sin contentManager)
- [x] CSS por página en `styles/pages/` con clase contenedora
- [x] README con metodologías, estructura, datos y rutas
- [x] **Build y salida (3.4)**: estático documentado; sin adapter

---

## Fase 1 — Limpieza y genericidad

Objetivo: que la base no dependa de un sitio concreto y no arrastre código innecesario.

| # | Tarea | Detalle |
|---|--------|--------|
| 1.2 | **Contenido de ejemplo genérico** | Sustituir textos “Finsy” y ejemplos concretos en `data/index.*.json` por placeholders neutros (“Site name”, “Welcome”, etc.). |
| 1.3 | **Config de ejemplo** | Dejar `config.json` y `seo.json` con valores de ejemplo (título, base_url, meta) que cada proyecto reemplace. |
| 1.4 | **Componentes opcionales** | Mover o marcar como opcionales componentes que no toda web necesita (p. ej. `Navbar.astro`, `Map.astro`): documentar en README que son plantillas/ejemplos. |
| 1.5 | **Páginas de ejemplo** | Dejar solo una página mínima (home con idiomas). Mover `maps.astro` a “ejemplo” o eliminarla de la base; documentar cómo añadir rutas nuevas. |

---

## Fase 2 — Estructura y convenciones

Objetivo: que cualquier desarrollador sepa dónde poner cada cosa y cómo nombrar.

| # | Tarea | Detalle |
|---|--------|--------|
| 2.1 | **Tipos base** | Unificar y documentar tipos en `lib/types/` (props de layout, props de SEO, estructura mínima de `data` por página). |
| 2.2 | **Convención de nombres** | Documentar en README: nombres de archivos (`kebab-case` para páginas/rutas, `PascalCase` para componentes), nombres de clases CSS (ej. `.page-<nombre>`). |
| 2.3 | **Alias y rutas** | Revisar `tsconfig` paths (`@/components`, `@/data`, etc.) y documentarlos; asegurar que no haya imports relativos profundos innecesarios. |
| 2.4 | **Carpeta `content/` (opcional)** | Si se quiere contenido en Markdown/MDX más adelante, definir una carpeta `content/` y cómo se relaciona con `data/` y las rutas. Dejar para cuando haga falta. |

---

## Fase 3 — Utilidades esenciales

Objetivo: cubrir lo que casi toda web necesita, sin librerías extra.

| # | Tarea | Detalle |
|---|--------|--------|
| 3.1 | **Página 404** | Añadir `src/pages/404.astro` (o el nombre que use Astro en tu versión), con layout base y mensaje genérico; opcionalmente con enlace a home y soporte de idioma si se desea. |
| 3.2 | **Variables de entorno** | Documentar uso de `import.meta.env` (Astro) para `PUBLIC_*` y variables de build; añadir `.env.example` con las claves que suelan usarse (site URL, analytics ID, etc.) sin valores reales. |
| 3.3 | **Favicon y meta por defecto** | Asegurar que el layout base use favicon y OG image desde config o env; que no queden rutas de imagen hardcodeadas a un dominio. |

---

## Fase 4 — Fundamentos reutilizables

Objetivo: patrones y piezas que sirvan para cualquier tipo de sitio.

| # | Tarea | Detalle |
|---|--------|--------|
| 4.1 | **Helpers mínimos** | En `lib/utils/`: solo funciones que la base use (ej. formatear fecha, slug desde string). Evitar helpers que dependan de markdown/blog si no están en el scope base. |
| 4.2 | **SEO y accesibilidad** | Revisar que el layout base tenga `lang` en `<html>`, que SEO use títulos/descripciones desde props o config; documentar buenas prácticas mínimas (heading hierarchy, alt en imágenes). |
| 4.3 | **Estilos base** | Dejar `global.css` con reset o normalización mínima y variables CSS (colores, fuentes, espaciado) que cada proyecto sobrescriba. |
| 4.4 | **Sitemap y robots** | Si se usa `@astrojs/sitemap`, configurarlo de forma genérica (site desde config/env). Añadir o documentar `robots.txt` según la salida (static/server). |

---

## Fase 5 — Documentación y arranque

Objetivo: que clonar el repo y empezar sea rápido y predecible.

| # | Tarea | Detalle |
|---|--------|--------|
| 5.1 | **README de arranque** | Sección “Empezar”: clone, `npm install`, `npm run dev`; qué tocar primero (config, data, una página). Incluir sección **“Dependencias opcionales”**: blog/MDX, React, sitemap (qué instalar y cómo añadir en `astro.config.mjs`). |
| 5.2 | **Checklist “nuevo proyecto”** | Lista en README o en `ROADMAP.md`: reemplazar título/site en config, sustituir data de ejemplo, opcionalmente quitar idiomas que no se usen. Si es app con backend: documentar dónde está la API y cómo se manejan sesiones/JWT desde el cliente. |
| 5.3 | **ROADMAP como referencia** | Mantener este archivo actualizado: marcar tareas hechas y añadir pasos nuevos si la base gana responsabilidades (ej. “plantilla de formulario de contacto”, “plantilla de blog”). |

---

## No incluir en la base (añadir por proyecto)

- Frameworks UI (React, Vue, Svelte, etc.) salvo que se documenten como opción explícita.
- Librerías de i18n completas; el patrón actual (JSON por idioma + rutas `[lang]`) es suficiente para la base.
- Componentes de diseño específicos (navbar concreto, mapas, carruseles): dejarlos como ejemplos o en un repo de “plantillas” aparte.
- CMS, auth, pagos, APIs externas: cada proyecto los integra según necesidad.

---

## Orden sugerido

1. **Fase 1** (limpieza) para que el repo sea claramente “base vacía”.
2. **Fase 3.1 y 3.2** (404 y env) para que cualquier despliegue sea coherente.
3. **Fase 2** (convenciones y tipos) para fijar reglas de juego.
4. **Fase 3.3** (favicon y meta) y **Fase 4** según prioridad del primer proyecto que use la base.
5. **Fase 5** en paralelo: mejorar README y checklist en cuanto la estructura esté estable.

Cuando una tarea esté hecha, se puede marcar en este documento (ej. `[x]`) para mantener el roadmap como referencia viva.
