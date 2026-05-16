---
name: astro-extract-script
description: "Extract an inline <script> block from an Astro component into a colocated ComponentName.ts file, then import it back."
---

# astro-extract-script

Extracts the inline `<script>` block of an Astro component into a separate TypeScript module (`.ts`) colocated in the same folder. Keeps the component clean and the logic testable.

## When to Apply

Use when:
- A component has a `<script>` block with more than ~5 lines of logic
- The user asks to "extract", "separate", or "modularize" a component's script
- Preparing a component for migration to the colocation pattern

## Step-by-Step

### Step 1: Read the Target Component

Read the `.astro` file and locate the `<script>` block. Identify:
- All functions defined inside
- Variables and state
- Event listeners attached
- Custom events dispatched or listened to
- Any imports already inside the script

### Step 2: Determine the Output Path

The `.ts` file goes in the **same folder** as the `.astro` file:

```
Before:
src/components/ui/blog/BlogHomeSearch.astro  ← has <script> inline

After:
src/components/ui/blog/BlogHomeSearch/
├── BlogHomeSearch.astro   ← imports from .ts
└── BlogHomeSearch.ts      ← extracted logic
```

> If the component is not yet in its own folder, first create the folder and move the `.astro` file (or use the `astro-migrate-component` skill).

### Step 3: Create `ComponentName.ts`

Move ALL content from the `<script>` block into the `.ts` file:

```typescript
// ComponentName.ts

// 1. Move all imports from <script> here
// 2. Wrap initialization logic in an exported init function
// 3. Keep helper functions as module-level functions (not exported unless reused)

export function initComponentName(): void {
  // DOM queries go INSIDE the init function for ViewTransitions compatibility
  const elements = document.querySelectorAll<HTMLElement>(".component-name");
  
  elements.forEach((el) => {
    el.addEventListener("event", handler);
  });

  // If the component listened to document events:
  document.addEventListener("custom-event:name", (e: Event) => {
    const customEvent = e as CustomEvent<{ data: string }>;
    // handle
  });
}

// Helper functions stay private (not exported)
function handler(event: Event): void {
  // ...
}
```

**Key rules for the extracted `.ts`**:
- Wrap all initialization in `export function initComponentName()` — called once from the `<script>` block
- Keep DOM queries **inside** `initComponentName()`, never at module top-level (breaks Astro ViewTransitions)
- Type all `querySelector` calls: `querySelector<HTMLInputElement>`, `querySelectorAll<HTMLElement>`, etc.
- If state is needed across calls, use module-level variables (not `window.*`)

### Step 4: Update the `<script>` Block in the `.astro` File

Replace the entire `<script>` block content with a single import:

```astro
<!-- Before -->
<script>
  // 300 lines of logic...
</script>

<!-- After -->
<script>
  import { initComponentName } from "./ComponentName.ts";
  initComponentName();
</script>
```

### Step 5: Verify Custom Events

If the script dispatches or listens to custom events, check `src/lib/types/events.ts`.
If the event is not typed yet, add it:

```typescript
// src/lib/types/events.ts
interface ComponentNameEventMap {
  "component-name:action": CustomEvent<{ payload: string }>;
}

// Merge with DocumentEventMap for full TypeScript support
declare global {
  interface Document {
    addEventListener<K extends keyof ComponentNameEventMap>(
      type: K,
      listener: (this: Document, ev: ComponentNameEventMap[K]) => void
    ): void;
  }
}
```

## Real Project Examples

### BlogHomeSearch

```
Before: src/components/ui/blog/BlogHomeSearch.astro (223 lines, 84 inline script)
After:
  src/components/ui/blog/BlogHomeSearch/
  ├── BlogHomeSearch.astro   (139 lines, clean)
  └── BlogHomeSearch.ts      (84 lines of filtering logic)
```

Extracted `.ts`:
```typescript
export function initBlogHomeSearch(): void {
  const input = document.querySelector<HTMLInputElement>("#blog-search");
  const cards = document.querySelectorAll<HTMLElement>("[data-post-card]");
  const counter = document.querySelector<HTMLElement>("#blog-count");
  let activeTag = "";

  input?.addEventListener("input", () => filterCards());

  document.querySelectorAll<HTMLButtonElement>("[data-tag-pill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTag = activeTag === btn.dataset.tagPill ? "" : (btn.dataset.tagPill ?? "");
      updateTagPills();
      filterCards();
    });
  });

  function filterCards(): void {
    const query = input?.value.toLowerCase() ?? "";
    let count = 0;
    cards.forEach((card) => {
      const matches =
        (card.dataset.title ?? "").toLowerCase().includes(query) &&
        (activeTag === "" || (card.dataset.tags ?? "").includes(activeTag));
      card.hidden = !matches;
      if (matches) count++;
    });
    if (counter) counter.textContent = String(count);
  }

  function updateTagPills(): void {
    document.querySelectorAll<HTMLButtonElement>("[data-tag-pill]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tagPill === activeTag);
    });
  }
}
```

### FocusTaskList

```
Before: src/components/ui/dashboard-classic/FocusTaskList.astro (356 lines, 332 inline script)
After:
  src/components/ui/dashboard-classic/FocusTaskList/
  ├── FocusTaskList.astro   (24 lines, clean)
  └── FocusTaskList.ts      (332 lines of state management)
```
