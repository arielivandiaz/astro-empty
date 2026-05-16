# Astro Empty

Base en **Astro** con salida **estática** (`output: "static"`): multiidioma ligero (JSON), blog, dashboard de ejemplo, primitivos de UI reutilizables y estilos acotados por página.

---

## Metodologías de trabajo

- **Contenido por idioma**: textos en JSON bajo `src/data/` (un archivo por idioma y por “pantalla”), sin librería i18n. Las páginas importan el JSON que corresponda; rutas dinámicas `[lang]` usan helpers en `src/lib/languages.ts` cuando aplica.
- **Una página, un CSS (cuando convenga)**: hojas en `src/styles/pages/` enlazadas desde la página o el layout; conviene anidar bajo una clase contenedora (ej. `.page-dashboard`) para no filtrar estilos al resto del sitio.
- **Componentes por capas**:
  - **`layout/`**: shells globales (`Base.astro`, `BlogLayout.astro`, …).
  - **`pages/`** (en `components/pages/`): ensamblajes de una vista (home, dashboard, blog home).
  - **`ui/buttons/`**, **`ui/inputs/`**, **`ui/table/`**, **`ui/lists/`**: primitivos base organizados por tipo.
  - **`ui/` por dominio**: `blog/`, `dashboard/`, `cta/` — features que componen los primitivos base.
  - **`utils/`**: SEO, GTM, etc.
- **Escalado planificado**: el archivo **`ROADMAP.md`** describe fases de la base (limpieza, convenciones, 404, env) y un **roadmap de componentes** (formularios, layout, feedback, navegación) para ir ampliando `ui/common/` sin perder criterio.

---

## Estructura de carpetas

```text
src/
├── components/
│   ├── layout/                 # Base.astro, BlogLayout.astro, …
│   ├── pages/                  # HomePage, DashboardPage, BlogHomePage, …
│   ├── ui/
│   │   ├── buttons/            # Button.astro
│   │   ├── inputs/             # InputText.astro
│   │   ├── table/              # Table.astro
│   │   ├── lists/              # Primitivos de listas (reservado)
│   │   ├── blog/               # Piezas del blog (+ README índice)
│   │   ├── dashboard/          # Shell dashboard (+ sidebar/, README)
│   │   ├── cta/newsletter/     # CTAs newsletter (Hero, Inline, Modal, …)
│   │   └── ...
│   └── utils/seo/              # SEO.astro, GTMBody.astro, …
├── config/                     # config.json, seo.json, theme.json, …
├── data/                       # JSON por página e idioma (index.*, blog.*, blog-home.*, 404.*)
├── lib/
│   ├── languages.ts            # Rutas i18n, getContentForLang, …
│   ├── types/                  # Tipos compartidos (BaseProps, …)
│   └── utils/                  # readingTime, …
├── pages/                      # Rutas = árbol de archivos
│   ├── index.astro             # /
│   ├── dashboard.astro         # /dashboard
│   ├── blog/                   # /blog, /blog/[slug]
│   ├── examples/newsletter.astro
│   ├── [lang]/                 # /en, /es, …
│   │   ├── index.astro
│   │   ├── blog/
│   │   └── 404.astro
│   ├── 404.astro
│   └── maps.astro              # ejemplo opcional
├── styles/
│   ├── global.css
│   └── pages/                  # index.css, blog.css, blog-home.css, dashboard.css, …
└── types/                      # Declaraciones TS si las necesitás
```

- **`public/`**: assets estáticos (favicon, imágenes referenciadas por URL fija).
- **Raíz del repo**: **`ROADMAP.md`** (plan de base + componentes genéricos).

---

## Imports y alias

En `tsconfig.json`, `@/*` apunta a `src/*`. Ejemplos:

```ts
import Base from "@/components/layout/Base.astro";
import Button from "@/components/ui/buttons/Button.astro";
import InputText from "@/components/ui/inputs/InputText.astro";
import "@/styles/pages/dashboard.css";
import contentEn from "@/data/index.en.json";
```

---

## Rutas de ejemplo

| URL (dev) | Origen | Notas |
|-----------|--------|--------|
| `/` | `pages/index.astro` | Home por defecto |
| `/en`, `/es` | `pages/[lang]/index.astro` | Mismo patrón para más idiomas |
| `/blog`, `/blog/...` | `pages/blog/*` | Blog sin prefijo de idioma |
| `/en/blog`, `/es/blog` | `pages/[lang]/blog/*` | Blog por idioma |
| `/dashboard` | `pages/dashboard.astro` | UI dashboard + tabla de ejemplo |
| `/examples/newsletter` | `pages/examples/newsletter.astro` | Vista previa de CTAs newsletter |

La consola de `npm run dev` indica el **puerto** exacto (suele ser `4321`).

---

## Datos y lenguajes

Los textos van en `src/data/`, **mismas claves** entre `.en.json`, `.es.json`, etc.

Ejemplo genérico:

```json
{
  "pageTitle": "Site name",
  "pageDescription": "Short description for meta.",
  "heroTitle": "Welcome",
  "heroDescription": "Replace with your content."
}
```

Blog: `blog.en.json` / `blog.es.json` (posts), `blog-home.*.json` (home del blog). Para una página nueva: añadir `about.en.json` / `about.es.json` y una ruta en `pages/` que los importe.

---

## Cómo añadir un idioma (ej. francés)

1. Crear `src/data/index.fr.json` con las mismas claves que `index.en.json`.
2. En `src/pages/[lang]/index.astro`, importar el JSON y extender la lógica que elige `t` según `Astro.params.lang` (o usar `getContentForLang` si centralizás mapas de contenido).

---

## Cómo escalar el proyecto

1. **Planificar primitivos y deuda técnica**  
   Leé **`ROADMAP.md`**: fases de limpieza de la base (Fases 1–5) y **roadmap de UI** (Fases A–E: Label, Textarea, Card, Badge, Modal, …). Marcá tareas como hechas cuando las completes.

2. **Nueva ruta**  
   Añadí un archivo en `src/pages/` (o una carpeta con `index.astro` / `[param].astro`). Importá `Base` (o el layout que corresponda) y el CSS de `styles/pages/` si necesitás estilos propios.

3. **Nueva vista compuesta**  
   Creá un componente en `src/components/pages/<nombre>/` y mantené la página fina: solo props, datos y composición.

4. **Nuevo control reutilizable**  
   Si sirve en más de un dominio (formularios, listados, modales genéricos), ubicarlo en **`src/components/ui/buttons/`**, **`src/components/ui/inputs/`**, **`src/components/ui/table/`** o **`src/components/ui/lists/`** según tipo (props + `variant` / tamaño + spread de atributos nativos).

5. **Feature acotada (blog, dashboard, marketing)**  
   Carpeta bajo **`src/components/ui/<dominio>/`**. Si el bloque es solo para una página, puede vivir como fragmento en `components/pages/`; si se repite, subilo a `ui/`.

6. **Tablas y datos**  
   **`Table.astro`** acepta `data: { columns, rows }`. Podés alimentarla desde JSON o desde el frontmatter de la página.

---

## Documentación adicional en el repo

| Archivo | Contenido |
|---------|-----------|
| **`ROADMAP.md`** | Estado de la base, fases 1–5, roadmap de componentes genéricos (A–E), diagrama mermaid. |
| **`src/components/ui/blog/README.md`** | Índice de componentes del blog, datos y estilos. |
| **`src/components/ui/dashboard/README.md`** | Composición del dashboard, FloatingNavbar, sidebar, `dashboard.css`. |
| **`src/components/utils/seo/SEO-README.md`** | Notas de SEO (si aplica). |

---

## Comandos

| Comando | Acción |
|---------|--------|
| `npm install` | Instalar dependencias |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera estáticos en `dist/` (sin adapter Node para servir la web) |
| `npm run preview` | Previsualizar el build en local |
| `npm run astro -- --help` | Ayuda del CLI de Astro |

---

## Configuración relevante

- **`src/config/config.json`**: sitio (`base_url`, `base_path`, `trailing_slash`, …); lo lee `astro.config.mjs`.
- **`src/config/seo.json`**: meta, Open Graph; consumo vía componentes SEO/GTM.
- **`astro.config.mjs`**: `output: "static"`, `site`, `base`, `trailingSlash` desde config.

---

## Referencias externas

- [Documentación de Astro](https://docs.astro.build)
- [Routing en Astro](https://docs.astro.build/en/guides/routing/)
