# astro-new-component

Creates a new Astro component following the project's colocation pattern where all files related to a component (`.astro`, `.css`, `.ts`) live in the same folder.

## When to Use This Workflow

Use when the user asks to:
- Create a new component, UI element, or page section
- Add a new button, card, form, modal, chart, or layout piece
- Build a new reusable block

## Colocation Pattern

```
src/components/ui/<category>/
└── ComponentName/
    ├── ComponentName.astro   ← always
    ├── ComponentName.css     ← if has styles (>10 lines)
    └── ComponentName.ts      ← if has JS interactivity
```

## Workflow

### Step 1: Gather Requirements

Ask the user (or infer from context):
- **Component name**: PascalCase (e.g. `BlogPostCard`, `FocusTaskItem`)
- **Category/location**: `ui/blog`, `ui/dashboard`, `ui/buttons`, `ui/inputs`, `ui/charts`, `ui/cta/newsletter`, `layout`, `pages/blog`, etc.
- **Has styles?**: Does it need a `.css` file?
- **Has interactivity?**: Does it need a `.ts` file (DOM events, localStorage, API calls)?
- **New types?**: Are there new TypeScript interfaces to add to `src/lib/types/components.ts`?

### Step 2: Create `ComponentName.astro`

**Without CSS or TS**:
```astro
---
export interface Props {
  // define props here
}

const { prop1, prop2 = "default" } = Astro.props;
---

<div class="component-name">
  <slot />
</div>
```

**With CSS**:
```astro
---
import "./ComponentName.css";

export interface Props {
  prop1: string;
  prop2?: boolean;
}

const { prop1, prop2 = false } = Astro.props;
---

<div class="component-name">
  <slot />
</div>
```

**With TS interactivity**:
```astro
---
import "./ComponentName.css";

export interface Props {
  prop1: string;
}

const { prop1 } = Astro.props;
---

<div class="component-name" data-prop={prop1}>
  <slot />
</div>

<script>
  import { initComponentName } from "./ComponentName.ts";
  initComponentName();
</script>
```

### Step 3: Create `ComponentName.css` (if needed)

```css
.component-name {
  /* base styles using CSS custom properties */
}

.component-name--variant {
  /* variant styles */
}
```

**Rules**:
- BEM-like class names: `.component-name`, `.component-name__element`, `.component-name--modifier`
- CSS custom properties for colors, spacing, sizes — no hardcoded values
- Dark mode: `[data-theme="dark"] .component-name { }`

### Step 4: Create `ComponentName.ts` (if needed)

```typescript
export function initComponentName(): void {
  // DOM queries INSIDE the init function (ViewTransitions compatibility)
  const elements = document.querySelectorAll<HTMLElement>(".component-name");
  elements.forEach((el) => el.addEventListener("click", handleClick));
}

function handleClick(event: Event): void {
  // handle interaction
}
```

**Rules**:
- Export one `init` function — the `<script>` block calls it
- DOM queries inside `initComponentName()`, never at module top-level
- Type all querySelector calls with generics

### Step 5: Add Types to `src/lib/types/components.ts` (if needed)

```typescript
// ComponentName
export interface ComponentNameProps {
  prop1: string;
  prop2?: boolean;
}
```

## Rules

- **Never** put more than 10 lines of CSS inside `<style>` — extract to `.css`
- **Never** put DOM logic inside `<script>` inline — extract to `.ts`
- **Always** import CSS in frontmatter: `import "./ComponentName.css"`
- **Always** import TS via script tag: `<script>import { init } from "./ComponentName.ts"; init();</script>`
- **Always** define `Props` inside the `.astro` file; shared types go in `src/lib/types/components.ts`
