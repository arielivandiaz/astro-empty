---
name: astro-migrate-component
description: "Migrate a flat .astro component file to the colocation pattern: create its folder, move the file, extract CSS and script to separate files, update all imports."
---

# astro-migrate-component

Fully migrates an existing Astro component from a flat file to the colocation pattern. Creates the component folder, moves the `.astro` file, extracts `<style>` to `.css`, extracts `<script>` to `.ts`, and updates all imports across the project.

## When to Apply

Use when:
- The user asks to "migrate", "refactor", or "organize" an existing component
- A component is a flat `.astro` file that needs to be converted to a folder
- Running a batch cleanup of the project

## Full Migration Checklist

```
Before:
src/components/ui/blog/BlogHero.astro   ← flat file, 196 lines CSS inline, no script

After:
src/components/ui/blog/BlogHero/
├── BlogHero.astro   ← clean: only template + props
├── BlogHero.css     ← extracted styles
└── BlogHero.ts      ← (only if had <script>)
```

## Step-by-Step

### Step 1: Read the Component

Read the current `.astro` file and inventory:
- [ ] Has `<style>` block? How many lines?
- [ ] Has `<script>` block? How many lines?
- [ ] Has hardcoded default props (e.g. `siteName = "Finsy"`)?
- [ ] Has types/interfaces defined inline that should be in `src/lib/types/components.ts`?
- [ ] What other files import this component? (grep for the filename)

### Step 2: Find All Imports of This Component

Search the entire project for any file importing the component:

```bash
grep -r "ComponentName" src/ --include="*.astro" --include="*.ts" -l
```

Note each file path — you will need to update these imports after moving.

### Step 3: Create the Folder

Create `src/components/<category>/ComponentName/`

### Step 4: Extract CSS (if `<style>` block exists)

Apply the `astro-extract-css` skill:
1. Create `ComponentName/ComponentName.css` with the style block content
2. Refactor repeated values to CSS custom properties
3. Remove `<style>` from the `.astro` file
4. Add `import "./ComponentName.css";` at the top of the frontmatter

### Step 5: Extract Script (if `<script>` block exists)

Apply the `astro-extract-script` skill:
1. Create `ComponentName/ComponentName.ts` with the script content wrapped in `export function initComponentName()`
2. Keep DOM queries inside the init function
3. Type all querySelector calls
4. Replace `<script>` block content with `import { initComponentName } from "./ComponentName.ts"; initComponentName();`

### Step 6: Extract Inline Types (if interfaces defined inside)

If the component defines interfaces that other components might need:
1. Move them to `src/lib/types/components.ts`
2. Update the import in the `.astro` file: `import type { MyInterface } from "@/lib/types/components";`

If the interfaces are component-specific and not shared:
- Keep the `Props` interface inside the `.astro` file (this is standard Astro practice)
- Move only non-Props interfaces (e.g. `BlogHeroCta`, `BlogHeroImage`) to `components.ts`

### Step 7: Write the Migrated `.astro` File

Write the cleaned `.astro` file to the new path: `ComponentName/ComponentName.astro`

The file should contain only:
- Frontmatter with CSS import, TS import (if applicable), type imports, and props destructuring
- The HTML template
- A `<script>` block with a single import line (if interactive)

### Step 8: Update All Imports in the Project

For each file found in Step 2, update the import path:

```astro
<!-- Before -->
import BlogHero from "@/components/ui/blog/BlogHero.astro";

<!-- After -->
import BlogHero from "@/components/ui/blog/BlogHero/BlogHero.astro";
```

> Search for both `@/components/...ComponentName.astro` and relative `./ComponentName.astro` patterns.

### Step 9: Delete the Original Flat File

Only delete the original `.astro` file after confirming:
- [ ] The new folder and files are created correctly
- [ ] All imports in the project have been updated
- [ ] The component renders correctly

## Priority Migration Order

Based on impact (most to least):

| Component | CSS Lines | Script Lines | Priority |
|-----------|-----------|-------------|----------|
| `FocusTaskList.astro` | ~24 | 332 | CRITICAL |
| `BlogHomeSearch.astro` | ~84 | 84 | CRITICAL |
| `Navbar.astro` | 340 | 9 | HIGH |
| `BlogHero.astro` | 196 | 0 | MEDIUM |
| `FocusTaskItem.astro` | 174 | 0 | MEDIUM |
| `InputText.astro` | 212 | 0 | MEDIUM |
| `Button.astro` | 167 | 0 | MEDIUM |
| All other UI components | varies | 0 | LOW |

## Example: Migrating Navbar.astro

**Before**: `src/components/Navbar.astro` (479 lines: 340 CSS + 9 script + 130 template)

**After**:
```
src/components/Navbar/
├── Navbar.astro   (~130 lines: clean template + props)
├── Navbar.css     (~340 lines: all styles)
└── Navbar.ts      (~20 lines: mobile toggle)
```

**Navbar.ts**:
```typescript
export function initNavbar(): void {
  const toggle = document.querySelector<HTMLButtonElement>("#nav-mobile-toggle");
  const menu = document.querySelector<HTMLElement>("#nav-mobile-menu");

  toggle?.addEventListener("click", () => {
    const isOpen = menu?.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}
```

**Navbar.astro** (after migration):
```astro
---
import "./Navbar.css";
import navbarConfig from "@/config/navbar.json";

export interface Props {
  logo?: string;
  logoAlt?: string;
}

const { logo = navbarConfig.logo, logoAlt = navbarConfig.logoAlt } = Astro.props;
const { siteName, menuItems, cta } = navbarConfig;
---

<nav class="navbar">
  <!-- template only, no inline CSS, no inline script -->
</nav>

<script>
  import { initNavbar } from "./Navbar.ts";
  initNavbar();
</script>
```

## Hardcoded Props Cleanup

If the component has hardcoded default values that should come from config:

```astro
<!-- Before: hardcoded in component -->
const { siteName = "Finsy", logo = "/images/logo.png" } = Astro.props;

<!-- After: read from config -->
import navbarConfig from "@/config/navbar.json";
const { siteName = navbarConfig.siteName, logo = navbarConfig.logo } = Astro.props;
```

And create `src/config/navbar.json`:
```json
{
  "siteName": "Astro Base",
  "logo": "/images/logo.png",
  "logoAlt": "Logo",
  "menuItems": [],
  "cta": { "label": "Get Started", "href": "#" }
}
```
