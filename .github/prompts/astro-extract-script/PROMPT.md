# astro-extract-script

Extracts the inline `<script>` block of an Astro component into a separate TypeScript module (`.ts`) colocated in the same folder.

## When to Use This Workflow

Use when:
- A component has a `<script>` block with more than ~5 lines of logic
- The user asks to "extract", "separate", or "modularize" a component's script
- Preparing a component for the colocation pattern

## Workflow

### Step 1: Read the Target Component

Read the `.astro` file. Locate the `<script>` block and identify:
- All functions defined
- Variables and state
- Event listeners
- Custom events dispatched or listened to
- Existing imports inside the script

### Step 2: Output Path

The `.ts` file goes in the **same folder** as the `.astro` file:

```
Before:
src/components/ui/blog/BlogHomeSearch.astro  ← <script> inline

After:
src/components/ui/blog/BlogHomeSearch/
├── BlogHomeSearch.astro   ← single import
└── BlogHomeSearch.ts      ← extracted logic
```

### Step 3: Create `ComponentName.ts`

```typescript
export function initComponentName(): void {
  // All DOM queries INSIDE this function (ViewTransitions compatibility)
  const el = document.querySelector<HTMLElement>(".component-name");
  
  el?.addEventListener("click", handleClick);
  
  document.addEventListener("custom:event", (e: Event) => {
    const custom = e as CustomEvent<{ data: string }>;
    // handle
  });
}

function handleClick(event: Event): void {
  // ...
}
```

**Rules**:
- Single exported `initComponentName()` function — called from `<script>` block
- DOM queries inside the init function, never at module top-level
- Type all querySelector calls: `querySelector<HTMLInputElement>`, `querySelectorAll<HTMLElement>`
- Module-level variables for state, never `window.*`

### Step 4: Update the `<script>` Block

```astro
<!-- Before: all logic inline -->
<script>
  // 300+ lines...
</script>

<!-- After: single import -->
<script>
  import { initComponentName } from "./ComponentName.ts";
  initComponentName();
</script>
```

### Step 5: Type Custom Events (if applicable)

Add to `src/lib/types/events.ts`:
```typescript
declare global {
  interface Document {
    addEventListener(
      type: "component-name:action",
      listener: (ev: CustomEvent<{ payload: string }>) => void
    ): void;
  }
}
```

## Real Project Targets

### BlogHomeSearch (84 lines → `BlogHomeSearch.ts`)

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

### FocusTaskList (332 lines → `FocusTaskList.ts`)

Contains: `readState()`, `writeState()`, `persistTaskState()`, `addSubtaskToCard()`, `updateSubtaskSummary()`, `classic-dashboard:add-task` event listener.
