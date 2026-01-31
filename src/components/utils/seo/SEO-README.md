# 🔍 Componente SEO

Componente completo de SEO que maneja todos los meta tags, Open Graph, Twitter Cards, JSON-LD y análisis usando la configuración desde `src/config/seo.json`.

## ✨ Características

- **Meta Tags Básicos**: title, description, keywords, author
- **Open Graph**: Para Facebook y LinkedIn
- **Twitter Cards**: Para Twitter
- **JSON-LD**: Datos estructurados para buscadores
- **Favicons**: Todos los tamaños y formatos
- **Analytics**: Google Analytics y Google Tag Manager
- **Verificación**: Google, Bing, Yandex
- **Robots**: Control de indexación
- **Canonical URLs**: Para evitar contenido duplicado

## 🚀 Uso Básico

### En el Layout Base

```astro
---
import SEO from "@/components/ui/SEO.astro";
---

<head>
  <SEO 
    title="Título de la página"
    description="Descripción de la página"
    image="/images/og-image.jpg"
  />
</head>
```

### En Páginas Específicas

```astro
---
// src/pages/index.astro
const seoData = {
  title: "Inicio",
  description: "Página principal de nuestro sitio",
  image: "/images/homepage-banner.jpg"
};
---

<Base {...seoData}>
  <!-- Contenido de la página -->
</Base>
```

### Para Artículos/Blog

```astro
---
const articleSeo = {
  title: "Título del Artículo",
  description: "Resumen del artículo",
  type: "article",
  article: {
    publishedTime: "2025-01-27T10:00:00Z",
    modifiedTime: "2025-01-27T15:30:00Z",
    author: "Juan Pérez",
    section: "Tecnología",
    tags: ["astro", "seo", "web development"]
  }
};
---

<Base {...articleSeo}>
  <!-- Contenido del artículo -->
</Base>
```

## ⚙️ Props del Componente

| Prop | Tipo | Descripción | Por Defecto |
|------|------|-------------|-------------|
| `title` | `string` | Título de la página | Del config |
| `description` | `string` | Descripción de la página | Del config |
| `image` | `string` | Imagen para OG/Twitter | Del config |
| `imageAlt` | `string` | Alt text de la imagen | Título de la página |
| `canonical` | `string` | URL canónica | URL actual |
| `noindex` | `boolean` | No indexar página | `false` |
| `type` | `'website' \| 'article' \| 'product' \| 'profile'` | Tipo de contenido | `'website'` |
| `article` | `object` | Datos específicos de artículo | - |

## 📁 Configuración (src/config/seo.json)

```json
{
  "meta": {
    "title": "Mi Sitio Web",
    "description": "Descripción de mi sitio",
    "author": "Mi Nombre",
    "keywords": ["palabra", "clave"],
    "language": "es"
  },
  "openGraph": {
    "title": "Mi Sitio - OG Title",
    "image": "/og-image.jpg",
    "siteName": "Mi Sitio"
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@miusuario",
    "creator": "@miusuario"
  },
  "analytics": {
    "googleAnalyticsId": "G-XXXXXXXXXX",
    "googleTagManagerId": "GTM-XXXXXXX"
  }
}
```

## 🔧 Componentes Relacionados

### GTMBody Component

Para Google Tag Manager, incluye `GTMBody.astro` justo después del `<body>`:

```astro
<body>
  <GTMBody />
  <!-- resto del contenido -->
</body>
```

## 📈 Analytics Setup

### Google Analytics 4

1. Obtén tu ID de GA4 (formato: `G-XXXXXXXXXX`)
2. Agrégalo a `seo.json`:

```json
{
  "analytics": {
    "googleAnalyticsId": "G-XXXXXXXXXX"
  }
}
```

### Google Tag Manager

1. Obtén tu ID de GTM (formato: `GTM-XXXXXXX`)
2. Agrégalo a `seo.json`:

```json
{
  "analytics": {
    "googleTagManagerId": "GTM-XXXXXXX"
  }
}
```

## 🔍 Verificación de Sitios

Agrega códigos de verificación para diferentes buscadores:

```json
{
  "verification": {
    "google": "código-de-verificación-google",
    "bing": "código-de-verificación-bing",
    "yandex": "código-de-verificación-yandex"
  }
}
```

## 🖼️ Favicons

El componente maneja automáticamente todos los favicons:

```json
{
  "favicon": {
    "icon": "/favicon.ico",
    "icon32": "/favicon-32x32.png",
    "icon16": "/favicon-16x16.png",
    "appleTouchIcon": "/apple-touch-icon.png",
    "webmanifest": "/site.webmanifest"
  }
}
```

## 🤖 Control de Robots

```json
{
  "robots": {
    "index": true,
    "follow": true,
    "archive": true,
    "snippet": true,
    "imageindex": true
  }
}
```

## 🎯 Mejores Prácticas

1. **Títulos únicos**: Cada página debe tener un título único
2. **Descripciones descriptivas**: 150-160 caracteres máximo
3. **Imágenes optimizadas**: 1200x630px para Open Graph
4. **URLs canónicas**: Siempre especifica la URL canónica
5. **Datos estructurados**: El componente genera JSON-LD automáticamente

## 🔧 Personalización

Para personalizar el comportamiento, modifica directamente:

- `src/components/ui/SEO.astro` - Componente principal
- `src/components/ui/GTMBody.astro` - Google Tag Manager body
- `src/config/seo.json` - Configuración global

## 🐛 Troubleshooting

### Analytics no funciona
- Verifica que los IDs sean correctos
- Revisa la consola del navegador
- Confirma que no hay bloqueadores de ads

### Meta tags no aparecen
- Verifica que el componente se importe correctamente
- Asegúrate que esté dentro del `<head>`
- Revisa la consola por errores de JavaScript

### Open Graph no funciona
- Usa el debugger de Facebook/LinkedIn
- Verifica que las imágenes sean accesibles públicamente
- Confirma el formato y tamaño de las imágenes
