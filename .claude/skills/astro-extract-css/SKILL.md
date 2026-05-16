---
name: astro-extract-css
description: "Extract an inline <style> block from an Astro component into a colocated ComponentName.css file, identify hardcoded values, and suggest CSS custom properties."
---

# astro-extract-css

Extracts the inline `<style>` block of an Astro component into a separate CSS file (`.css`) colocated in the same folder. Also identifies hardcoded color, spacing, and radius values and proposes CSS custom properties.

## When to Apply

Use when:
- A component has a `<style>` block with more than ~10 lines
- The user asks to "extract", "separate", or "clean up" a component's styles
- Preparing a component for the colocation pattern

## Step-by-Step

### Step 1: Read the Target Component

Read the `.astro` file and locate the `<style>` block. Note:
- Total line count of the style block
- Whether it uses `:global()` selectors or `is:global` attribute
- Hardcoded color values (hex, rgb, hsl)
- Repeated spacing/padding values
- Repeated border-radius values
- Any `@media` queries

### Step 2: Determine Output Path

The `.css` file goes in the **same folder** as the `.astro` file:

```
Before:
src/components/ui/buttons/Button.astro   ← has <style> with 167 lines

After:
src/components/ui/buttons/Button/
├── Button.astro   ← imports the CSS file
└── Button.css     ← extracted styles
```

> If the component is not yet in its own folder, first create the folder and move the `.astro` file (or use `astro-migrate-component`).

### Step 3: Create `ComponentName.css`

Copy the entire content of the `<style>` block to `ComponentName.css`.

If the original `<style>` block had `is:global` or `:global()` selectors, preserve those semantics in the CSS file (the selectors remain as-is since the file will be imported globally).

```css
/* ComponentName.css */

/* Paste original styles here */
.component-name {
  /* ... */
}
```

### Step 4: Replace CSS Custom Properties for Repeated Values

Scan the extracted CSS for repeated hardcoded values and replace them with CSS custom properties:

**Colors** — if a color appears more than once:
```css
/* Before */
.btn { background: #2476ff; }
.btn:hover { background: #0d3fcc; }

/* After */
.btn {
  --btn-bg: #2476ff;
  --btn-bg-hover: #0d3fcc;
  background: var(--btn-bg);
}
.btn:hover { background: var(--btn-bg-hover); }
```

**Spacing** — if padding/gap values repeat across size variants:
```css
/* Before */
.btn--sm { padding: 0.4rem 0.85rem; font-size: 0.85rem; }
.btn--md { padding: 0.6rem 1rem; font-size: 0.9rem; }
.btn--lg { padding: 0.75rem 1.25rem; font-size: 1rem; }

/* After */
.btn--sm { --btn-py: 0.4rem; --btn-px: 0.85rem; --btn-fs: 0.85rem; }
.btn--md { --btn-py: 0.6rem; --btn-px: 1rem; --btn-fs: 0.9rem; }
.btn--lg { --btn-py: 0.75rem; --btn-px: 1.25rem; --btn-fs: 1rem; }
.btn { padding: var(--btn-py) var(--btn-px); font-size: var(--btn-fs); }
```

**Border radius** — standardize on project scale:
```css
/* Use project variables if defined in src/styles/global.css */
border-radius: var(--radius-md, 10px);
```

### Step 5: Update the `.astro` File

Remove the `<style>` block and add an import in the frontmatter:

```astro
---
// Add at the top of the frontmatter imports
import "./ComponentName.css";

// ... rest of frontmatter
---

<!-- Remove <style> block entirely -->
```

> **Why frontmatter import instead of `<style>@import`?**
> Importing in the frontmatter treats the CSS as a global asset processed by Vite — consistent with how other CSS files in this project work. The `<style>@import` approach keeps Astro's scoping which can conflict with class-based styling patterns.

### Step 6: Verify No Scoping Issues

If the original `<style>` was scoped (no `is:global`) and used simple class selectors, the extracted CSS should work identically since it becomes a global import. However, check for any `:where()` or `:has()` patterns that relied on Astro's scoping — these may need to be made more specific.

## Common Patterns to Refactor

### Variant × Size Explosion

If you see this pattern (exponential CSS):
```css
.ui-input--surface.ui-input--sz-sm { ... 8 rules ... }
.ui-input--surface.ui-input--sz-md { ... 8 rules ... }
.ui-input--surface.ui-input--sz-lg { ... 8 rules ... }
.ui-input--muted.ui-input--sz-sm { ... 8 rules ... }
/* ... continues ... */
```

Refactor to CSS custom properties:
```css
/* Size tokens */
.ui-input--sz-sm { --input-py: 0.55rem; --input-px: 0.85rem; --input-fs: 0.85rem; }
.ui-input--sz-md { --input-py: 0.6rem; --input-px: 0.85rem; --input-fs: 0.9rem; }
.ui-input--sz-lg { --input-py: 0.75rem; --input-px: 1rem; --input-fs: 1rem; }

/* Variant tokens */
.ui-input--surface { --input-bg: #fff; --input-border: #d4d4d8; --input-color: #18181b; }
.ui-input--muted { --input-bg: #f4f4f5; --input-border: transparent; --input-color: #52525b; }

/* Apply tokens once */
.ui-input {
  padding: var(--input-py) var(--input-px);
  font-size: var(--input-fs);
  background: var(--input-bg);
  border-color: var(--input-border);
  color: var(--input-color);
}
```

### Dark Mode

If the component has dark mode overrides, keep them as data-attribute selectors:
```css
/* Light (default) */
.component-name { --bg: #fff; --color: #18181b; }

/* Dark */
[data-theme="dark"] .component-name { --bg: #18181b; --color: #f4f4f5; }
```

## Real Project Examples

### Button.astro (~167 lines CSS)

```
Before: src/components/ui/buttons/Button.astro  (167 lines style block)
After:
  src/components/ui/buttons/Button/
  ├── Button.astro   (frontmatter + template only)
  └── Button.css     (refactored with CSS custom properties, ~80 lines)
```

### InputText.astro (~212 lines CSS)

```
Before: src/components/ui/inputs/InputText.astro  (212 lines style block)
After:
  src/components/ui/inputs/InputText/
  ├── InputText.astro   (clean)
  └── InputText.css     (variant × size explosion → custom properties, ~90 lines)
```

### Navbar.astro (~340 lines CSS)

```
Before: src/components/Navbar.astro  (340 lines style block)
After:
  src/components/Navbar/
  ├── Navbar.astro   (clean)
  └── Navbar.css     (~340 lines preserved, can refactor hover/transition tokens)
```
