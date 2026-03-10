# Astro Empty

Proyecto base en Astro con soporte multiidioma sencillo, estructura por componentes/páginas y estilos aislados por ruta.

---

## Metodologías de trabajo

- **Contenido por idioma**: textos en archivos JSON por idioma (`src/data/`), sin librerías i18n. Cada página importa el JSON que necesita.
- **Una página, un CSS**: cada página puede tener su archivo CSS dedicado en `src/styles/pages/` (por ejemplo `index.css`), con estilos acoplados a una clase contenedora (ej. `.page-index`) para no afectar al resto.
- **Componentes por contexto**: componentes de layout en `layout/`, de página en `components/pages/`, de UI reutilizable en `components/ui/`, utilidades/SEO en `components/utils/`.
- **Rutas por idioma**: la raíz `/` usa un idioma por defecto; las variantes por idioma viven bajo `/[lang]` (ej. `/en`, `/es`) con un único archivo de página que elige el contenido según el parámetro.

---

## Estructura de carpetas

```text
src/
├── components/
│   ├── layout/          # Layouts (Base.astro, etc.)
│   ├── pages/            # Componentes de página (HomePage.astro, etc.)
│   ├── ui/               # Componentes de UI reutilizables (Map.astro, etc.)
│   └── utils/            # Utilidades (SEO, GTM, etc.)
├── config/               # Configuración global (config.json, seo.json, etc.)
├── data/                 # Contenido por página e idioma (JSON)
│   └── index.en.json
│   └── index.es.json
├── lib/
│   ├── types/            # Tipos TypeScript compartidos
│   └── utils/            # Utilidades (readingTime, etc.)
├── pages/                # Rutas de la aplicación
│   ├── index.astro       # Ruta: /
│   ├── [lang]/
│   │   └── index.astro   # Rutas: /en, /es, ...
│   └── maps.astro        # Ruta: /maps
├── styles/
│   ├── global.css        # Estilos globales
│   └── pages/            # CSS por página (index.css, etc.)
└── types/                # Declaraciones de tipos (assets, etc.)
```

- **`public/`**: recursos estáticos (imágenes, favicon, etc.).

---

## Datos y lenguajes

Los textos de cada “pantalla” se guardan en JSON bajo `src/data/`, **un archivo por idioma** y por página lógica:

- `src/data/index.en.json` → textos de la home en inglés.
- `src/data/index.es.json` → textos de la home en español.

Cada JSON expone las mismas claves (por ejemplo `pageTitle`, `pageDescription`, `heroTitle`, `heroDescription`) para que la página solo cambie el archivo que importa.

Ejemplo de `index.en.json`:

```json
{
  "pageTitle": "Test",
  "pageDescription": "This is a test page.",
  "heroTitle": "Welcome to Finsy",
  "heroDescription": "A modern web application"
}
```

Para una nueva página (por ejemplo “about”): crear `about.en.json` y `about.es.json` en `src/data/` y que la página correspondiente los importe según el idioma.

---

## Rutas e idioma

| URL                    | Archivo que responde        | Idioma |
|------------------------|-----------------------------|--------|
| `http://localhost:4322/`   | `src/pages/index.astro`     | Por defecto (inglés) |
| `http://localhost:4322/en` | `src/pages/[lang]/index.astro` | Inglés |
| `http://localhost:4322/es` | `src/pages/[lang]/index.astro` | Español |

- **`/`**: usa siempre el contenido en inglés (import directo de `index.en.json` en `pages/index.astro`).
- **`/[lang]`**: la misma página `[lang]/index.astro` sirve `/en`, `/es`, etc. y elige el JSON según `Astro.params.lang`.

No se usa la ruta `/en/index` ni `/es/index`: en Astro, `index.astro` es la página principal del segmento, así que la URL es solo `/:lang`.

---

## Cómo añadir un idioma (ej. francés)

1. Crear `src/data/index.fr.json` con las mismas claves que `index.en.json` / `index.es.json`.
2. En `src/pages/[lang]/index.astro`:
   - Importar el nuevo JSON: `import contentFr from "@/data/index.fr.json";`
   - Incluir el caso en la elección de `t`, por ejemplo:  
     `const t = lang === "es" ? contentEs : lang === "fr" ? contentFr : contentEn;`

La ruta `/fr` pasará a servir la home en francés.

---

## Comandos

| Comando           | Acción |
|-------------------|--------|
| `npm install`     | Instalar dependencias |
| `npm run dev`     | Servidor de desarrollo (por defecto en `localhost:4321` o el puerto que indique Astro) |
| `npm run build`   | Build de producción (requiere adapter si `output: "server"`) |
| `npm run preview` | Previsualizar el build en local |
| `npm run astro -- --help` | Ayuda del CLI de Astro |

---

## Configuración relevante

- **`src/config/config.json`**: sitio (título, base_url, base_path, trailing_slash, etc.).
- **`src/config/seo.json`**: meta, Open Graph, JSON-LD, analytics (ej. GTM). Lo consumen los componentes de SEO y GTMBody con import directo, sin `contentManager`.
- **`astro.config.mjs`**: integraciones (React, MDX, sitemap, etc.), `output: "server"` y opciones de markdown.

---

## Referencias

- [Documentación de Astro](https://docs.astro.build)
- [Routing en Astro](https://docs.astro.build/en/guides/routing/)
