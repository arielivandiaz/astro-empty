# astro-migrate-component

Fully migrates an existing Astro component from a flat file to the colocation pattern. Creates the component folder, moves the `.astro` file, extracts styles and scripts to separate files, and updates all imports.

## When to Use This Workflow

Use when:
- The user asks to "migrate", "refactor", or "organize" an existing component
- A component is a flat `.astro` file that needs to be converted to a folder

## Result

```
Before:
src/components/ui/blog/BlogHero.astro   ← flat, 196 lines CSS inline

After:
src/components/ui/blog/BlogHero/
├── BlogHero.astro   ← clean: template + props only
├── BlogHero.css     ← extracted styles
└── BlogHero.ts      ← (only if had <script>)
```

## Workflow

### Step 1: Inventory the Component

Read the `.astro` file:
- [ ] Has `<style>` block? (line count)
- [ ] Has `<script>` block? (line count)
- [ ] Has hardcoded default props (e.g. `siteName = "Finsy"`)?
- [ ] Has non-Props interfaces that should go in `src/lib/types/components.ts`?

### Step 2: Find All Importers

Search the project:
```bash
grep -r "ComponentName" src/ --include="*.astro" --include="*.ts" -l
```

### Step 3: Create Folder

```
src/components/<category>/ComponentName/
```

### Step 4: Extract CSS

1. Create `ComponentName/ComponentName.css` with style block content
2. Refactor repeated values to CSS custom properties (see `astro-extract-css`)
3. Remove `<style>` from `.astro` file
4. Add `import "./ComponentName.css";` to frontmatter

### Step 5: Extract Script (if applicable)

1. Create `ComponentName/ComponentName.ts` with logic wrapped in `export function initComponentName()`
2. Keep DOM queries inside the init function
3. Replace `<script>` block content with:
   ```
   import { initComponentName } from "./ComponentName.ts";
   initComponentName();
   ```

### Step 6: Move Shared Types

Non-Props interfaces → `src/lib/types/components.ts`. Keep `Props` interface in the `.astro` file.

### Step 7: Write Migrated `.astro`

Clean file at `ComponentName/ComponentName.astro` with only:
- Frontmatter (imports + props)
- HTML template
- `<script>` with single import (if interactive)

### Step 8: Update All Imports

For each file found in Step 2:
```astro
<!-- Before -->
import BlogHero from "@/components/ui/blog/BlogHero.astro";

<!-- After -->
import BlogHero from "@/components/ui/blog/BlogHero/BlogHero.astro";
```

### Step 9: Delete Original File

Only after imports are updated and component renders correctly.

## Priority Order

| Component | Script | CSS | Priority |
|-----------|--------|-----|----------|
| `FocusTaskList.astro` | 332 lines | 24 | CRITICAL |
| `BlogHomeSearch.astro` | 84 lines | 84 | CRITICAL |
| `Navbar.astro` | 9 lines | 340 | HIGH |
| `InputText.astro` | 0 | 212 | MEDIUM |
| `BlogHero.astro` | 0 | 196 | MEDIUM |
| `FocusTaskItem.astro` | 0 | 174 | MEDIUM |
| `Button.astro` | 0 | 167 | MEDIUM |

## Hardcoded Props → Config

```astro
<!-- Before -->
const { siteName = "Finsy" } = Astro.props;

<!-- After -->
import navbarConfig from "@/config/navbar.json";
const { siteName = navbarConfig.siteName } = Astro.props;
```

`src/config/navbar.json`:
```json
{
  "siteName": "Astro Base",
  "logo": "/images/logo.png",
  "logoAlt": "Logo",
  "menuItems": [],
  "cta": { "label": "Get Started", "href": "#" }
}
```
