# Estructura de Carpetas: Colocation Pattern

Cada componente vive en su propia carpeta con todos sus archivos juntos:
`ComponentName.astro` + `ComponentName.css` + `ComponentName.ts` (si tiene interactividad).

---

## src/

```
src/
│
├── components/
│   │
│   ├── layout/
│   │   ├── Base/
│   │   │   └── Base.astro                  # Layout raíz (SEO + ViewTransitions)
│   │   └── BlogLayout/
│   │       ├── BlogLayout.astro
│   │       └── BlogLayout.css
│   │
│   ├── pages/                              # Componentes de página completa
│   │   ├── blog/
│   │   │   ├── BlogHomePage/
│   │   │   │   └── BlogHomePage.astro
│   │   │   └── BlogNotFound/
│   │   │       └── BlogNotFound.astro
│   │   ├── dashboard/
│   │   │   └── DashboardPage/
│   │   │       └── DashboardPage.astro
│   │   ├── dashboard-classic/
│   │   │   └── DashboardClassicPage/
│   │   │       └── DashboardClassicPage.astro
│   │   └── home/
│   │       └── HomePage/
│   │           └── HomePage.astro
│   │
│   └── ui/                                # Componentes reutilizables
│       │
│       ├── blog/
│       │   ├── AuthorCard/
│       │   │   ├── AuthorCard.astro
│       │   │   └── AuthorCard.css
│       │   ├── BlogBody/
│       │   │   ├── BlogBody.astro
│       │   │   └── BlogBody.css
│       │   ├── BlogEntryFooter/
│       │   │   ├── BlogEntryFooter.astro
│       │   │   └── BlogEntryFooter.css
│       │   ├── BlogHeader/
│       │   │   ├── BlogHeader.astro
│       │   │   └── BlogHeader.css
│       │   ├── BlogHero/
│       │   │   ├── BlogHero.astro
│       │   │   └── BlogHero.css
│       │   ├── BlogHomeFooter/
│       │   │   ├── BlogHomeFooter.astro
│       │   │   └── BlogHomeFooter.css
│       │   ├── BlogHomeHero/
│       │   │   ├── BlogHomeHero.astro
│       │   │   └── BlogHomeHero.css
│       │   ├── BlogHomeSearch/
│       │   │   ├── BlogHomeSearch.astro    # Solo HTML/renderizado
│       │   │   ├── BlogHomeSearch.css
│       │   │   └── BlogHomeSearch.ts      # Lógica de búsqueda y filtrado
│       │   ├── BlogImage/
│       │   │   ├── BlogImage.astro
│       │   │   └── BlogImage.css
│       │   ├── BlogPostCard/
│       │   │   ├── BlogPostCard.astro
│       │   │   └── BlogPostCard.css
│       │   ├── BlogThemeToggle/
│       │   │   ├── BlogThemeToggle.astro
│       │   │   └── BlogThemeToggle.ts
│       │   └── TagsAndRelated/
│       │       ├── TagsAndRelated.astro
│       │       └── TagsAndRelated.css
│       │
│       ├── buttons/
│       │   └── Button/
│       │       ├── Button.astro
│       │       └── Button.css
│       │
│       ├── charts/
│       │   ├── AudienceActivityCard/
│       │   │   ├── AudienceActivityCard.astro
│       │   │   ├── AudienceActivityCard.css
│       │   │   └── AudienceActivityCard.ts
│       │   ├── BasicBarChart/
│       │   │   ├── BasicBarChart.astro
│       │   │   └── BasicBarChart.ts
│       │   ├── BasicDonutChart/
│       │   │   ├── BasicDonutChart.astro
│       │   │   └── BasicDonutChart.ts
│       │   ├── BasicLineChart/
│       │   │   ├── BasicLineChart.astro
│       │   │   └── BasicLineChart.ts
│       │   └── CircularProgressChart/
│       │       ├── CircularProgressChart.astro
│       │       └── CircularProgressChart.ts
│       │
│       ├── cta/
│       │   └── newsletter/
│       │       ├── NewsletterHero/
│       │       │   ├── NewsletterHero.astro
│       │       │   └── NewsletterHero.css
│       │       ├── NewsletterInline/
│       │       │   ├── NewsletterInline.astro
│       │       │   └── NewsletterInline.css
│       │       ├── NewsletterModal/
│       │       │   ├── NewsletterModal.astro
│       │       │   ├── NewsletterModal.css
│       │       │   └── NewsletterModal.ts
│       │       └── NewsletterSubscribe/
│       │           ├── NewsletterSubscribe.astro
│       │           └── NewsletterSubscribe.css
│       │
│       ├── dashboard/
│       │   ├── DashboardContent/
│       │   │   ├── DashboardContent.astro
│       │   │   └── DashboardContent.css
│       │   ├── FloatingNavbar/
│       │   │   ├── FloatingNavbar.astro
│       │   │   └── FloatingNavbar.css
│       │   ├── HeaderBar/
│       │   │   ├── HeaderBar.astro
│       │   │   └── HeaderBar.css
│       │   └── sidebar/
│       │       ├── Sidebar/
│       │       │   ├── Sidebar.astro
│       │       │   └── Sidebar.css
│       │       ├── SidebarAvatarBottom/
│       │       │   ├── SidebarAvatarBottom.astro
│       │       │   └── SidebarAvatarBottom.css
│       │       ├── SidebarBrandTop/
│       │       │   ├── SidebarBrandTop.astro
│       │       │   └── SidebarBrandTop.css
│       │       ├── SidebarMobile/
│       │       │   ├── SidebarMobile.astro
│       │       │   ├── SidebarMobile.css
│       │       │   └── SidebarMobile.ts
│       │       ├── SidebarNavIcon/
│       │       │   ├── SidebarNavIcon.astro
│       │       │   └── SidebarNavIcon.css
│       │       └── SidebarRail/
│       │           ├── SidebarRail.astro
│       │           └── SidebarRail.css
│       │
│       ├── dashboard-classic/
│       │   ├── FocusFab/
│       │   │   ├── FocusFab.astro
│       │   │   └── FocusFab.css
│       │   ├── FocusMobileBottomNav/
│       │   │   ├── FocusMobileBottomNav.astro
│       │   │   └── FocusMobileBottomNav.css
│       │   ├── FocusProgressHero/
│       │   │   ├── FocusProgressHero.astro
│       │   │   └── FocusProgressHero.css
│       │   ├── FocusQuickAdd/
│       │   │   ├── FocusQuickAdd.astro
│       │   │   ├── FocusQuickAdd.css
│       │   │   └── FocusQuickAdd.ts
│       │   ├── FocusSidebar/
│       │   │   ├── FocusSidebar.astro
│       │   │   └── FocusSidebar.css
│       │   ├── FocusTaskItem/
│       │   │   ├── FocusTaskItem.astro
│       │   │   └── FocusTaskItem.css
│       │   ├── FocusTaskList/
│       │   │   ├── FocusTaskList.astro     # Solo renderizado
│       │   │   ├── FocusTaskList.css
│       │   │   └── FocusTaskList.ts       # Estado, localStorage, eventos
│       │   └── FocusTopBar/
│       │       ├── FocusTopBar.astro
│       │       └── FocusTopBar.css
│       │
│       ├── inputs/
│       │   ├── Checkbox/
│       │   │   ├── Checkbox.astro
│       │   │   └── Checkbox.css
│       │   └── InputText/
│       │       ├── InputText.astro
│       │       └── InputText.css
│       │
│       ├── table/
│       │   └── Table/
│       │       ├── Table.astro
│       │       └── Table.css
│       │
│       └── Map/
│           ├── Map.astro
│           ├── Map.css
│           └── Map.ts
│
├── Navbar/                                # Navbar standalone (fuera de ui/ por uso global)
│   ├── Navbar.astro
│   ├── Navbar.css
│   └── Navbar.ts                         # Mobile toggle
│
├── config/                               # Configuración estática del sitio
│   ├── config.json
│   ├── menu.json
│   ├── navbar.json                       # (nuevo) Items y config de Navbar
│   ├── seo.json
│   ├── social.json
│   └── theme.json
│
├── data/                                 # Contenido i18n
│   ├── 404.en.json
│   ├── 404.es.json
│   ├── blog.en.json
│   ├── blog.es.json
│   ├── blog-home.en.json
│   ├── blog-home.es.json
│   ├── index.en.json
│   └── index.es.json
│
├── lib/
│   ├── languages.ts                      # Helpers i18n
│   ├── types/
│   │   ├── baseProps.ts                  # BaseProps, ArticleSeoProps
│   │   ├── components.ts                 # (nuevo) Todos los tipos UI centralizados
│   │   ├── events.ts                     # (nuevo) Custom events tipados
│   │   └── index.ts
│   └── utils/
│       ├── readingTime.ts
│       └── slugify.ts                    # (nuevo) Función única, sin duplicados
│
├── pages/                                # Rutas Astro (solo routing, sin lógica)
│   ├── [lang]/
│   │   ├── 404.astro
│   │   ├── blog/
│   │   │   ├── [slug].astro
│   │   │   └── index.astro
│   │   └── index.astro
│   ├── api/
│   │   └── todo-boards/
│   │       └── [boardId].json.ts
│   ├── blog/
│   │   ├── [slug].astro
│   │   └── index.astro
│   ├── es/
│   │   └── rss.xml.ts
│   ├── examples/
│   ├── og/
│   │   └── [...route].ts
│   ├── 404.astro
│   ├── classic-dashboard.astro
│   ├── dashboard.astro
│   ├── index.astro
│   ├── maps.astro
│   └── rss.xml.ts
│
└── styles/
    ├── global.css                        # Reset + fuentes
    └── pages/                            # CSS exclusivo de páginas completas
        ├── 404.css
        ├── blog.css
        ├── blog-home.css
        ├── dashboard.css
        └── index.css
```

---

## Reglas del patrón

| Archivo | Cuándo crearlo |
|---------|---------------|
| `ComponentName.astro` | Siempre |
| `ComponentName.css` | Si el componente tiene más de ~10 líneas de CSS |
| `ComponentName.ts` | Si el componente tiene lógica JS interactiva (eventos, DOM, estado) |

## Qué NO va en la carpeta del componente

- **Tipos TypeScript**: van en `src/lib/types/components.ts` (se comparten entre componentes)
- **Utilidades puras**: van en `src/lib/utils/` (slugify, readingTime, etc.)
- **Config de contenido**: va en `src/config/` o `src/data/`

## Convención de imports

```astro
---
// En FocusTaskList.astro — importa desde su propio directorio
import type { FocusTaskItem } from "@/lib/types/components";
---

<script>
  // Script inline solo importa el módulo colocado
  import { initTaskManager } from "./FocusTaskList.ts";
  initTaskManager();
</script>
```

---

## Skills propuestos (adaptados a este patrón)

### `astro-new-component`
Crea la carpeta del componente con sus archivos base:
- `ComponentName/ComponentName.astro` con Props interface
- `ComponentName/ComponentName.css` con selector raíz
- `ComponentName/ComponentName.ts` (opcional, si es interactivo)
- Agrega los tipos al archivo `src/lib/types/components.ts`

### `astro-extract-script`
Dado un componente con `<script>` inline:
- Extrae el script a `ComponentName/ComponentName.ts`
- Reemplaza el inline por `import "./ComponentName.ts"`
- Tipar funciones exportadas

### `astro-extract-css`
Dado un componente con `<style>` inline:
- Extrae los estilos a `ComponentName/ComponentName.css`
- Reemplaza el `<style>` por `<link rel="stylesheet">` o import
- Identifica valores hardcodeados para proponer variables CSS

### `astro-migrate-component`
Para componentes existentes que NO están en carpeta propia:
- Crea la carpeta
- Mueve el `.astro`
- Ejecuta `astro-extract-script` y `astro-extract-css`
- Actualiza todos los imports del proyecto que apunten al archivo movido
