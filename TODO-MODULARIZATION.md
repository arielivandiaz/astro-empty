# TODO: Modularización del Proyecto

Objetivo: separar cada responsabilidad en su módulo correspondiente, sin lógica inline innecesaria.

---

## CRÍTICO

### ~~[x] C1 — Extraer lógica de FocusTaskList a módulo TypeScript~~

~~**Problema**: `src/components/ui/dashboard-classic/FocusTaskList.astro` tenía 332 líneas de script inline.~~

**Completado**:
- `src/components/ui/dashboard-classic/FocusTaskList/FocusTaskList.astro` — solo renderizado (22 líneas)
- `src/components/ui/dashboard-classic/FocusTaskList/FocusTaskList.ts` — toda la lógica extraída, usa `slugify` de `@/lib/utils/slugify`
- Import en `DashboardClassicPage.astro` actualizado

---

### ~~[x] C2 — Extraer lógica de búsqueda de BlogHomeSearch a módulo TypeScript~~

~~**Problema**: `src/components/ui/blog/BlogHomeSearch.astro` tenía 84 líneas de lógica inline.~~

**Completado**:
- `src/components/ui/blog/BlogHomeSearch/BlogHomeSearch.astro` — solo HTML/renderizado
- `src/components/ui/blog/BlogHomeSearch/BlogHomeSearch.ts` — lógica de búsqueda y filtrado por tags
- Import en `BlogHomePage.astro` actualizado

---

## ALTA PRIORIDAD

### ~~[x] A1 — Desmonolizar Navbar.astro~~

~~**Problema**: 479 líneas en un solo archivo (340 CSS inline, script inline, props hardcodeadas).~~

**Completado**:
- `src/components/Navbar/Navbar.astro` — template limpio, defaults desde config JSON
- `src/components/Navbar/Navbar.css` — estilos extraídos, usa design tokens
- `src/components/Navbar/Navbar.ts` — mobile toggle
- `src/config/navbar.json` — siteName, menuItems, CTAs configurables
- Import en `maps.astro` actualizado

---

### ~~[x] A2 — Eliminar duplicación de `slugify()`~~

~~**Problema**: Función idéntica en `FocusTaskItem.astro` y `FocusTaskList.astro`.~~

**Completado**:
- `src/lib/utils/slugify.ts` — función única exportada
- `FocusTaskItem.astro` — importa desde `@/lib/utils/slugify`
- `FocusTaskList/FocusTaskList.ts` — importa desde `@/lib/utils/slugify`

---

### ~~[x] A3 — Centralizar tipos TypeScript dispersos~~

~~**Problema**: Tipos definidos dentro de componentes individuales, no reutilizables.~~

**Completado**:
- `src/lib/types/components.ts` — todos los tipos UI centralizados:
  - Blog: `BlogHeroCta`, `BlogHeroImage`, `PostCardData`
  - Dashboard Classic: `FocusThemeMode`, `FocusNavItem`, `FocusTaskItem`, `FocusSubtaskItem`
  - Newsletter: `NewsletterFormBaseProps`, `newsletterDefaultCopy`
- `classic-types.ts` — re-exporta desde `@/lib/types/components` (backward compat)
- `newsletter-types.ts` — re-exporta desde `@/lib/types/components` (backward compat)
- `FocusTaskItem.astro` — importa tipos desde `@/lib/types/components`
- `FocusTaskList/FocusTaskList.astro` — importa tipos desde `@/lib/types/components`
- `BlogHomeSearch/BlogHomeSearch.astro` — importa `PostCardData` desde `@/lib/types/components`

---

## MEDIA PRIORIDAD

### ~~[x] M1 — Migrar componentes existentes al patrón colocation~~

~~**Contexto**: Los componentes nuevos ya usan colocation (cada uno en su carpeta con `.astro` + `.css` + `.ts`). Los componentes existentes con CSS inline significativo aún no han sido migrados.~~

**Completado** (~40 componentes migrados):
- `ui/blog/`: AuthorCard, BlogBody, BlogEntryFooter, BlogHeader, BlogHero, BlogHomeFooter, BlogHomeHero, BlogImage, BlogPostCard, BlogThemeToggle, TagsAndRelated
- `ui/buttons/`: Button (con M2 CSS refactor)
- `ui/charts/`: AudienceActivityCard, BasicBarChart, BasicDonutChart, BasicLineChart, CircularProgressChart
- `ui/dashboard/`: DashboardContent, FloatingNavbar, HeaderBar + sidebar: Sidebar, SidebarAvatarBottom, SidebarBrandTop, SidebarMobile, SidebarNavIcon, SidebarRail
- `ui/dashboard-classic/`: FocusFab, FocusMobileBottomNav, FocusProgressHero, FocusQuickAdd, FocusSidebar, FocusTaskItem, FocusTopBar
- `ui/inputs/`: Button, Checkbox, InputText (con M2 CSS refactor)
- `ui/newsletter/`: NewsletterHero, NewsletterInline, NewsletterModal, NewsletterSubscribe
- `ui/table/Table/`, `ui/Map/Map/`
- Todos los archivos planos `.astro` eliminados; imports en páginas/layouts actualizados

---

### ~~[x] M2 — Refactorizar CSS repetitivo en InputText y Button con CSS custom properties~~

~~**Problema**: Combinaciones variante × tamaño generan bloques CSS duplicados.~~

**Completado**:
- `Button/Button.css` — tokens por tamaño `--_px`, `--_py`, `--_fs`, `--_r` en `.ui-btn--sz-{sm|md|lg}`
- `InputText/InputText.css` — tokens por tamaño `--_p`, `--_fs`, `--_r` en `.ui-input--sz-{sm|md|lg}`
- Elimina 3×3 bloques variante×tamaño → 3 size classes + 1 variant base con `var(--_*, default)`

---

### ~~[x] M3 — Design tokens globales~~

~~**Problema**: Colores, radios y espaciado hardcodeados en múltiples archivos.~~

**Completado**:
- `src/styles/_tokens.css` — sistema completo de design tokens:
  - Tipografía: `--font-heading`, `--font-body`, escala de tamaños
  - Colores: paleta completa + aliases semánticos + dark mode
  - Gradientes: `--gradient-hero`, `--gradient-cta`, `--gradient-primary`, `--gradient-dark`
  - Spacing, radios, sombras, transiciones, z-index
  - Tokens de componentes: `--btn-*`, `--card-*`, `--badge-*`
- `global.css` — importa `_tokens.css` y las nuevas fuentes (Outfit + Work Sans)

---

### ~~[x] M4 — Estandarizar convención de props en componentes~~

~~**Problema**: Algunos componentes reciben objetos de traducción completos, otros props individuales.~~

**Evaluado — convención actual es correcta y consistente**:
- Objetos para datos de la misma fuente: `post: PostCardData`, `author: AuthorCardProps`, `t` de i18n
- Props individuales para atributos configurables independientes: newsletter copy, dashboard child components
- La separación en A3 ya resolvió la raíz del problema (tipos centralizados → interfaces bien definidas)

---

## BAJA PRIORIDAD

### ~~[x] B1 — Limpiar paths en tsconfig.json~~

**Completado**: Eliminados `@/layout/*`, `@/shortcodes/*` y `@/partials/*` — no eran usados en ningún archivo del proyecto.

---

### ~~[x] B2 — Consolidar rutas blog EN-only vs i18n~~

**Completado**: Eliminados `/pages/blog/index.astro` y `/pages/blog/[slug].astro`.
- `astro.config.mjs` — redirects `/blog` → `/en/blog` y `/blog/[slug]` → `/en/blog/[slug]`
- `DashboardPage.astro` — 2 links actualizados a `/en/blog/...`
- Ruta canónica es ahora siempre `/en/blog/...` o `/es/blog/...`

---

### ~~[x] B3 — Documentar y tipar custom events~~

**Completado**:
- `src/lib/types/events.ts` — declara `ClassicDashboardAddTaskDetail` y augmenta `DocumentEventMap`
- `FocusTaskList.ts` — importa el tipo, elimina el cast manual `(event as CustomEvent<...>)`

---

### ~~[x] B4 — Conectar menu.json con Navbar~~

**Completado**: `menu.json` estaba vacío y sin ningún import en el proyecto. Eliminado. Navbar usa exclusivamente `navbar.json`.

---

## ESTRUCTURA ACTUAL (post-refactor)

```
src/
├── components/
│   ├── layout/
│   │   ├── Base.astro
│   │   └── BlogLayout.astro
│   ├── Navbar/                          ✅ colocation
│   │   ├── Navbar.astro
│   │   ├── Navbar.css
│   │   └── Navbar.ts
│   ├── pages/
│   │   ├── blog/BlogHomePage.astro
│   │   ├── dashboard/DashboardPage.astro
│   │   ├── dashboard-classic/DashboardClassicPage.astro
│   │   └── home/HomePage.astro
│   └── ui/
│       ├── blog/                        ✅ todos en colocation
│       │   ├── BlogHomeSearch/
│       │   ├── BlogHero/
│       │   ├── BlogPostCard/
│       │   └── ...
│       ├── buttons/Button/              ✅ colocation (M2 refactor)
│       ├── charts/                      ✅ todos en colocation
│       ├── dashboard/                   ✅ todos en colocation
│       ├── dashboard-classic/           ✅ todos en colocation
│       │   ├── FocusTaskList/
│       │   └── ...
│       ├── inputs/                      ✅ todos en colocation (M2 refactor)
│       ├── Map/                         ✅ colocation
│       ├── newsletter/                  ✅ todos en colocation
│       ├── table/Table/                 ✅ colocation
│       └── sections/                   ✅ colocation (nuevos)
│           ├── HeroSection/
│           ├── SplitSection/
│           ├── FeaturesSection/
│           ├── TestimonialsSection/
│           ├── PricingSection/
│           ├── CtaSection/
│           └── LogosSection/
├── config/
│   ├── config.json
│   ├── menu.json
│   ├── navbar.json                      ✅ nuevo
│   ├── seo.json
│   ├── social.json
│   └── theme.json
├── lib/
│   ├── languages.ts
│   ├── types/
│   │   ├── baseProps.ts
│   │   ├── components.ts               ✅ nuevo — tipos centralizados
│   │   └── index.ts
│   └── utils/
│       ├── readingTime.ts
│       └── slugify.ts                  ✅ nuevo
└── styles/
    ├── _tokens.css                     ✅ nuevo — design tokens
    ├── global.css                      ✅ actualizado
    └── pages/
```

---

## RESUMEN

| ID | Descripción | Estado | Esfuerzo |
|----|-------------|--------|---------|
| C1 | Extraer scripts FocusTaskList | ✅ Completado | — |
| C2 | Extraer scripts BlogHomeSearch | ✅ Completado | — |
| A1 | Desmonolizar Navbar | ✅ Completado | — |
| A2 | Eliminar slugify duplicada | ✅ Completado | — |
| A3 | Centralizar tipos TS | ✅ Completado | — |
| M3 | Design tokens globales | ✅ Completado | — |
| M1 | Migrar componentes restantes a colocation | ✅ Completado | — |
| M2 | CSS custom properties (Input/Button) | ✅ Completado | — |
| M4 | Estandarizar convención de props | ✅ Completado | — |
| B1 | Limpiar tsconfig paths | ✅ Completado | — |
| B2 | Consolidar rutas blog i18n | ✅ Completado | — |
| B3 | Tipar custom events | ✅ Completado | — |
| B4 | Conectar menu.json con Navbar | ✅ Completado | — |
