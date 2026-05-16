# astro-migrate-component

Fully migrates an existing Astro component from a flat file to the colocation pattern. Creates the component folder, moves the `.astro` file, extracts `<style>` to `.css`, extracts `<script>` to `.ts`, and updates all imports across the project.

## When to Apply

Use when:
- The user asks to "migrate", "refactor", or "organize" an existing component
- A component is a flat `.astro` file that needs to be converted to a folder
- Running a batch cleanup of the project

## Result

```
Before:
src/components/ui/blog/BlogHero.astro   ← flat file, 196 lines CSS inline

After:
src/components/ui/blog/BlogHero/
├── BlogHero.astro   ← clean: only template + props
├── BlogHero.css     ← extracted styles
└── BlogHero.ts      ← (only if had <script>)
```

## Step-by-Step

### Step 1: Inventory the Component

Read the current `.astro` file and check:
- [ ] Has `<style>` block? How many lines?
- [ ] Has `<script>` block? How many lines?
- [ ] Has hardcoded default props (e.g. `siteName = "Finsy"`)?
- [ ] Has interfaces that should be in `src/lib/types/components.ts`?

### Step 2: Find All Imports

Search the project for any file importing this component:

```bash
grep -r "ComponentName" src/ --include="*.astro" --include="*.ts" -l
```

Note each file path — update these after moving.

### Step 3: Create the Folder

```
src/components/<category>/ComponentName/
```

### Step 4: Extract CSS

Apply `astro-extract-css`:
1. Create `ComponentName/ComponentName.css` with the style block content
2. Refactor repeated values to CSS custom properties
3. Remove `<style>` from the `.astro` file
4. Add `import "./ComponentName.css";` to frontmatter

### Step 5: Extract Script

Apply `astro-extract-script` (if `<script>` exists):
1. Create `ComponentName/ComponentName.ts` wrapping logic in `export function initComponentName()`
2. Keep DOM queries inside the init function
3. Replace `<script>` block with `import { initComponentName } from "./ComponentName.ts"; initComponentName();`

### Step 6: Extract Inline Types

If the component defines non-Props interfaces:
1. Move them to `src/lib/types/components.ts`
2. Update the import: `import type { MyInterface } from "@/lib/types/components";`

Keep the `Props` interface inside the `.astro` file (standard Astro practice).

### Step 7: Write Migrated Files

Write the cleaned `.astro` to `ComponentName/ComponentName.astro`. It should contain only:
- Frontmatter with imports and props destructuring
- The HTML template
- A `<script>` with a single import line (if interactive)

### Step 8: Update All Imports in the Project

For each file found in Step 2:

```astro
<!-- Before -->
import BlogHero from "@/components/ui/blog/BlogHero.astro";

<!-- After -->
import BlogHero from "@/components/ui/blog/BlogHero/BlogHero.astro";
```

### Step 9: Delete the Original Flat File

Only after confirming all imports are updated and the component renders correctly.

## Priority Order

| Component | CSS Lines | Script Lines | Priority |
|-----------|-----------|-------------|----------|
| `FocusTaskList.astro` | ~24 | 332 | CRITICAL |
| `BlogHomeSearch.astro` | ~84 | 84 | CRITICAL |
| `Navbar.astro` | 340 | 9 | HIGH |
| `BlogHero.astro` | 196 | 0 | MEDIUM |
| `FocusTaskItem.astro` | 174 | 0 | MEDIUM |
| `InputText.astro` | 212 | 0 | MEDIUM |
| `Button.astro` | 167 | 0 | MEDIUM |

## Hardcoded Props Cleanup

If the component has hardcoded defaults that should come from config:

```astro
<!-- Before -->
const { siteName = "Finsy" } = Astro.props;

<!-- After -->
import navbarConfig from "@/config/navbar.json";
const { siteName = navbarConfig.siteName } = Astro.props;
```

Create `src/config/navbar.json`:
```json
{
  "siteName": "Astro Base",
  "logo": "/images/logo.png",
  "logoAlt": "Logo",
  "menuItems": [],
  "cta": { "label": "Get Started", "href": "#" }
}
```
