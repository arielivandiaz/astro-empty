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
- [x] **Primitivos UI base**: `ui/buttons/Button.astro`, `ui/inputs/InputText.astro` (variantes/size, props nativas HTML)
- [x] **Tabla genérica**: `ui/table/Table.astro` (datos por JSON: columnas + filas)
- [x] **CTA newsletter**: variantes Hero, Inline, Modal, tarjeta (`Subscribe`); datos compartidos en `newsletter-types.ts`
- [x] **Dashboard**: layout con sidebar (`ui/dashboard/sidebar/`), `FloatingNavbar`, `HeaderBar`, `DashboardContent`, `Table` de ejemplo
- [x] **Blog**: home + entrada, `BlogHomeSearch` con `InputText` variant `search`; índice de componentes en `ui/blog/README.md`
- [x] **Página de ejemplos**: `/examples/newsletter` para previsualizar bloques newsletter

---

## Roadmap de componentes genéricos (`src/components/ui/`)

Objetivo: crecer la librería de **primitivos reutilizables** sin acoplar la base a un producto concreto. Los componentes de dominio (blog editorial, dashboard, CTA) deben **componer** estos primitivos cuando tenga sentido.

### Convención de carpetas

| Ubicación | Contenido |
|-----------|-----------|
| **`ui/buttons/`** | Piezas genéricas de acción (p. ej. `Button.astro`). |
| **`ui/inputs/`** | Campos reutilizables de formulario (p. ej. `InputText.astro`). |
| **`ui/table/`** | Tablas de datos (p. ej. `Table.astro`). |
| **`ui/lists/`** | Base reservada para primitivas de listas. |
| **`ui/cta/`**, **`ui/blog/`**, **`ui/dashboard/`** | Features o dominio; no son “atoms” obligatorios para toda web. |

### Principios de diseño (alineados con `Button` e `InputText`)

- Mismos **tokens visuales** donde sea posible: violeta (`#6d28d9` / `#5b21b6`), slate, radios ~10–12px, sombras suaves.
- **Accesibilidad**: etiquetas, foco visible, roles cuando el patrón no sea un elemento nativo obvio.
- **Sin lógica de negocio** en los primitivos base (sin fetch, sin auth); solo presentación y atributos passthrough.

### Ya implementado (referencia)

| Componente | Ruta | Notas |
|------------|------|--------|
| **Button** | `buttons/Button.astro` | `variant`: primary, inverse, ghostIcon; `size` sm/md/lg; `pill`; resto = atributos de `<button>`. |
| **InputText** | `inputs/InputText.astro` | `variant`: surface, muted, onDark, search; `fieldSize` sm/md/lg; resto = atributos de `<input>`. |
| **Table** | `table/Table.astro` | Prop `data: { columns, rows }`; caption / `labelledBy`; scroll horizontal. |

---

### Fase A — Formularios (prioridad alta)

| # | Componente | Descripción |
|---|--------------|-------------|
| A.1 | **Label** | `htmlFor`, texto, opcional indicador requerido; accesible. |
| A.2 | **FieldError** / hint | Mensaje bajo el campo; enlazar con `aria-describedby`. |
| A.3 | **Textarea** | Mismo contrato visual que `InputText` (variant + fieldSize). |
| A.4 | **Checkbox** y **Radio** | Estados disabled, foco; radios agrupados por `name`. |
| A.5 | **Switch** | Toggle accesible (`role="switch"`) para preferencias (tema, notificaciones). |
| A.6 | **Select** | `<select>` estilizado; valorar combobox solo si un proyecto lo exige. |

**Orden sugerido:** A.1 → A.2 → A.3 → A.4/A.5 → A.6.

---

### Fase B — Contenedores y layout

| # | Componente | Descripción |
|---|--------------|-------------|
| B.1 | **Card** | Superficie con borde/sombra (paneles dashboard, bloques de contenido). |
| B.2 | **Stack** / **Cluster** | Flex con `gap` y dirección; reduce CSS repetido en páginas. |
| B.3 | **Divider** | Separador visual o espaciador semántico. |
| B.4 | **Container** | `max-width` + padding horizontal alineado con layouts. |

---

### Fase C — Feedback y estado

| # | Componente | Descripción |
|---|--------------|-------------|
| C.1 | **Badge** | Etiquetas, contadores, estado (éxito, pendiente). |
| C.2 | **Alert** | Mensajes inline (errores de formulario, avisos). |
| C.3 | **Spinner** / **Skeleton** | Carga (útil si se añaden islands o datos remotos). |
| C.4 | **EmptyState** | Ilustración o texto + CTA cuando tablas o listas están vacías. |

---

### Fase D — Navegación y overlays

| # | Componente | Descripción |
|---|--------------|-------------|
| D.1 | **TextLink** / **Link** | Estilos de enlace primario/secundario. |
| D.2 | **Breadcrumb** | Jerarquía de rutas (blog, áreas internas). |
| D.3 | **Tabs** | Pestañas accesibles (`tablist` / `tabpanel`). |
| D.4 | **Modal** / **Dialog** | Base con `<dialog>` reutilizable; refactor del modal en newsletter si conviene. |

---

### Fase E — Datos y media genéricos

| # | Componente | Descripción |
|---|--------------|-------------|
| E.1 | **Avatar** | Imagen + fallback por iniciales. |
| E.2 | **Icon** (opcional) | Wrapper para SVG o set de iconos consistente. |
| E.3 | **Prose** | Contenedor tipográfico para contenido HTML (complemento a cuerpos de blog si se desea algo neutro). |

---

### Dependencias entre fases (visión rápida)

```mermaid
flowchart TB
  Button[Button hecho]
  InputText[InputText hecho]
  FaseA[Fase A — Formularios]
  FaseB[Fase B — Layout]
  FaseC[Fase C — Feedback]
  FaseD[Fase D — Nav y overlays]
  FaseE[Fase E — Datos y media]
  Button --> FaseA
  InputText --> FaseA
  FaseA --> FaseB
  FaseB --> FaseC
  FaseC --> FaseD
  FaseD --> FaseE
```

### Qué no duplicar

- **Blog**: piezas editoriales (`BlogHero`, `BlogPostCard`, …) pueden seguir en `ui/blog/`; extraer a primitivos base solo patrones que repitas fuera del blog (p. ej. **Card**).
- **Dashboard**: navegación lateral y barras flotantes son **dominio**; usar primitivas base para botones, inputs y futuros badges dentro de esos layouts.
- **Newsletter**: es CTA de producto; ya reutiliza `Button` e `InputText`.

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
| 5.3 | **ROADMAP como referencia** | Mantener este archivo actualizado: marcar tareas hechas y añadir pasos nuevos si la base gana responsabilidades (ej. “plantilla de formulario de contacto”, “plantilla de blog”). Incluye el **roadmap de componentes genéricos** (`ui/common/`, fases A–E). |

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
6. **Componentes UI (fases A–E)** según necesidad del siguiente feature: priorizar **Fase A** (formularios) si hay muchos formularios; **Fase B** (Card/Stack) si se unifica layout de dashboard o listados.

Cuando una tarea esté hecha, se puede marcar en este documento (ej. `[x]`) para mantener el roadmap como referencia viva.
