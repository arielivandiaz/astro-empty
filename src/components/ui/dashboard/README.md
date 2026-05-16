# Componentes UI del dashboard

Piezas reutilizables para layouts tipo dashboard (navegación lateral, barra superior, acciones rápidas). Están en Astro con estilos **scoped** en cada `.astro`, salvo donde se indique dependencia de `src/styles/pages/dashboard.css`.

Los componentes de la **sidebar** viven en la carpeta **`sidebar/`** dentro de `ui/dashboard`.

---

## Resumen rápido

| Componente | Rol |
|------------|-----|
| **SidebarRail** | Contenedor visual (pastilla glass) que agrupa marca, menú y avatar en **desktop**. |
| **SidebarBrandTop** | Botón circular de marca arriba del rail. |
| **Sidebar** | Menú vertical con tooltips que rotan; **solo desktop** (≥960px vía composición con el rail). |
| **SidebarNavIcon** | Icono de cada ítem del menú (rail vs móvil); usado por `Sidebar` y `SidebarMobile`. |
| **SidebarAvatarBottom** | Avatar / enlace inferior del rail. |
| **SidebarMobile** | Barra de navegación inferior **solo móvil** (≤959px). |
| **FloatingNavbar** | Barra de acciones arriba a la derecha (desktop) / header móvil con menú hamburguesa. |
| **HeaderBar** | Bloque de marca (título + subtítulo) enlazable; posición fija arriba-izquierda en desktop y oculto en móvil vía CSS global. |
| **DashboardContent** | Contenedor del área principal: viewport completo con márgenes para rail, navbar flotante y docks móviles. |

---

## DashboardContent

**Archivo:** `DashboardContent.astro`

**Props:** ninguna (solo `<slot />`).

**Comportamiento**

- Envuelve el contenido scrollable del dashboard.
- Estilos en **`dashboard.css`** (clase `.dashboard-content`):
  - **Desktop:** `min-height: 100dvh`, `padding-left` para el **SidebarRail**, `padding-top` para la fila **HeaderBar + FloatingNavbar** (incluye avatar que sobresale), `padding-right` para que el texto no entre bajo la pastilla derecha.
  - **Móvil:** `padding` acorde al header blanco superior y al **SidebarMobile** inferior.
- Variables CSS en `.page-dashboard` (ajustables por página): `--dashboard-rail-gap`, `--dashboard-top-safe`, `--dashboard-end-safe`.

**Uso:** colocar **después** de `SidebarRail`, `SidebarMobile` y `FloatingNavbar`, y meter dentro `HeaderBar` (fijo) + bloques de contenido.

---

## SidebarRail

**Archivo:** `sidebar/SidebarRail.astro`

**Props**

- `title` (opcional): etiqueta accesible del `<aside>` (default: `"Navigation"`).

**Comportamiento**

- Renderiza `<aside class="sidebar-rail">` con `<slot />`.
- **Desktop:** fijo a la izquierda, pastilla vertical con blur y borde.
- **Móvil:** `display: none` (el menú principal en pantallas chicas lo cubre `SidebarMobile`).

**Uso típico:** envolver en orden `SidebarBrandTop`, `Sidebar`, `SidebarAvatarBottom`.

---

## SidebarBrandTop

**Archivo:** `sidebar/SidebarBrandTop.astro`

**Props**

- `href` (opcional, default `/dashboard`)
- `icon` (opcional, default `✦`) — emoji o texto del logo
- `label` (opcional, default `"Home"`) — `aria-label` / `title`

**Comportamiento**

- Círculo con gradiente violeta y sombra; estilos propios en el componente.

---

## Sidebar

**Archivo:** `sidebar/Sidebar.astro`

**Props**

- `title` (opcional): `aria-label` del `<nav>` (default `"Dashboard"`).
- `items`: array de `{ label, href, active?, icon? }`.

**Comportamiento (desktop)**

- Cada ítem es un enlace con “surface” que rota **90° → 0°** al hover/focus, mostrando el texto; el **icono** no gira (contrarrotación en `SidebarNavIcon`, clase `.sidebar-nav-icon__inner`).
- Ítem `active`: mismo tamaño circular que el resto; icono resaltado sin mostrar siempre el texto (el texto aparece en hover como los demás).
- Pensado para vivir **dentro de `SidebarRail`**; no incluye reglas para móvil.

---

## SidebarNavIcon

**Archivo:** `sidebar/SidebarNavIcon.astro`

**Props**

- `variant`: `"rail"` | `"mobile"` — rail usa caja + contrarrotación para el menú vertical; móvil solo el glifo.
- `symbol` (opcional, default `"•"`) — emoji o texto corto (típicamente `item.icon`).

**Nota:** los estados hover/active del rail enlazan con las clases del padre vía `:global(.dashboard-sidebar__link…)`; en móvil con `:global(.sidebar-mobile__link…)`.

---

## SidebarAvatarBottom

**Archivo:** `sidebar/SidebarAvatarBottom.astro`

**Props**

- `href` (opcional, default `/dashboard`)
- `avatarSrc` (opcional): URL de imagen
- `avatarAlt` (opcional, default `"Profile"`)

**Comportamiento**

- Círculo blanco con imagen o inicial derivada de `avatarAlt`.

---

## SidebarMobile

**Archivo:** `sidebar/SidebarMobile.astro`

**Props**

- `title` (opcional, default `"Navigation"`).
- `items`: mismo shape que `Sidebar` (`SidebarMobileItem`).

**Comportamiento**

- **Desktop:** `display: none`.
- **Móvil:** `position: fixed` abajo al centro, barra horizontal tipo dock con icono + etiqueta siempre visibles, estados hover/active independientes del `Sidebar` de escritorio.

**Nota:** conviene pasar el **mismo array de ítems** que a `Sidebar` para no duplicar rutas (como en `DashboardPage.astro`).

---

## FloatingNavbar

**Archivo:** `FloatingNavbar.astro`

**Props**

- `title` (opcional): título accesible del bloque (default menú rápido).
- `items`: `{ label, href, active?, icon? }[]` (icon suele ser emoji).
- `brandLabel` (opcional): texto central en móvil si no usas slot `brand`.
- `avatarSrc`, `avatarAlt`, `avatarName`, `profileHref` (opcionales): avatar a la derecha; sin imagen se muestra la inicial de `avatarName`.

**Slots**

- `brand` (opcional): sustituye el párrafo por defecto con `brandLabel`. En **desktop** el slot de marca está oculto para no duplicar el `HeaderBar`.

**Comportamiento**

- **Desktop (≥960px):** pastilla oscura fija arriba a la derecha: iconos en fila + avatar grande que sobresale del borde.
- **Móvil:** barra blanca ancho completo arriba: hamburguesa, marca (`brandLabel` o slot), avatar; el panel desplegable lista los mismos `items` con icono + texto.
- Script **inline** (`data-floating-nav`): abre/cierra panel, Escape, clic fuera.

**Estilos:** clases `dashboard-floating-nav*` en `src/styles/pages/dashboard.css` (importar esa hoja en la página del dashboard).

---

## HeaderBar

**Archivo:** `HeaderBar.astro`

**Props**

- `title` (string)
- `subtitle` (opcional)
- `href` (opcional, default `/dashboard`)

**Comportamiento**

- Un único `<a>` con título (y subtítulo opcional). No trae `<style>`: la apariencia y el layout (fijo arriba-izquierda en desktop, oculto en móvil) viven en **`dashboard.css`** (clases `dashboard-header-bar*`).

---

## Estilos globales del dashboard

En páginas que usen **FloatingNavbar** y **HeaderBar**, importar:

```ts
import "@/styles/pages/dashboard.css";
```

Ahí están también `.page-dashboard` (paddings, fondo móvil, espacio para barra inferior), `.sr-only`, etc.

Los componentes bajo **`sidebar/`** (incl. **SidebarNavIcon**) llevan sus estilos en el propio `.astro` (scoped).

---

## Ejemplo de composición

Patrón usado en `DashboardPage.astro`:

```astro
---
import "@/styles/pages/dashboard.css";
import SidebarRail from "@/components/ui/dashboard/sidebar/SidebarRail.astro";
import SidebarBrandTop from "@/components/ui/dashboard/sidebar/SidebarBrandTop.astro";
import Sidebar from "@/components/ui/dashboard/sidebar/Sidebar.astro";
import SidebarAvatarBottom from "@/components/ui/dashboard/sidebar/SidebarAvatarBottom.astro";
import SidebarMobile from "@/components/ui/dashboard/sidebar/SidebarMobile.astro";
import FloatingNavbar from "@/components/ui/dashboard/FloatingNavbar.astro";
import HeaderBar from "@/components/ui/dashboard/HeaderBar.astro";
import DashboardContent from "@/components/ui/dashboard/DashboardContent.astro";

const sidebarNavItems = [
  { label: "Overview", href: "/dashboard", active: true, icon: "✦" },
  // ...
];
---

<SidebarRail title="Navigation">
  <SidebarBrandTop href="/dashboard" icon="✦" label="Home" />
  <Sidebar title="Navigation" items={[...sidebarNavItems]} />
  <SidebarAvatarBottom href="/dashboard" avatarSrc="..." avatarAlt="Profile" />
</SidebarRail>

<SidebarMobile title="Navigation" items={[...sidebarNavItems]} />

<FloatingNavbar title="Quick actions" brandLabel="Dashboard" items={[...]} avatarSrc="..." />

<DashboardContent>
  <div class="dashboard-main">
    <HeaderBar title="Dashboard" subtitle="..." href="/dashboard" />
    <!-- …contenido… -->
  </div>
</DashboardContent>
```

---

## Dependencias entre componentes

```mermaid
flowchart TB
  subgraph desktop [Desktop]
    Rail[SidebarRail]
    Brand[SidebarBrandTop]
    Nav[Sidebar]
    Avatar[SidebarAvatarBottom]
    Rail --> Brand
    Rail --> Nav
    Rail --> Avatar
  end
  Mobile[SidebarMobile]
  Float[FloatingNavbar]
  Head[HeaderBar]
  CSS[dashboard.css]
  Float -.-> CSS
  Head -.-> CSS
```

- **SidebarMobile** es independiente del rail (mismo contenido de menú, otra UI).
- **FloatingNavbar** y **HeaderBar** comparten tokens/layout con el resto de la página vía `dashboard.css`.
