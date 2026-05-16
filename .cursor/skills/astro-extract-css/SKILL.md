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

### Step 3: Create `ComponentName.css`

Copy the entire content of the `<style>` block to `ComponentName.css`.

### Step 4: Replace CSS Custom Properties for Repeated Values

Scan the extracted CSS for repeated hardcoded values and replace them:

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

**Spacing** — if padding values repeat across size variants:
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

**Variant × Size Explosion** — most common pattern:
```css
/* Before: exponential blocks */
.ui-input--surface.ui-input--sz-sm { ... 8 rules ... }
.ui-input--surface.ui-input--sz-md { ... 8 rules ... }
.ui-input--muted.ui-input--sz-sm { ... 8 rules ... }

/* After: custom properties */
.ui-input--sz-sm { --input-py: 0.55rem; --input-px: 0.85rem; --input-fs: 0.85rem; }
.ui-input--sz-md { --input-py: 0.6rem; --input-px: 0.85rem; --input-fs: 0.9rem; }
.ui-input--surface { --input-bg: #fff; --input-border: #d4d4d8; }
.ui-input--muted { --input-bg: #f4f4f5; --input-border: transparent; }
.ui-input { padding: var(--input-py) var(--input-px); background: var(--input-bg); }
```

### Step 5: Update the `.astro` File

Remove the `<style>` block and add an import in the frontmatter:

```astro
---
// Add at top of frontmatter
import "./ComponentName.css";

// rest of frontmatter...
---

<!-- No <style> block -->
```

> **Why frontmatter import?** Importing in the frontmatter treats the CSS as a global asset processed by Vite — consistent with how other CSS files in this project work.

### Step 6: Dark Mode

If the component has dark mode overrides, keep them as data-attribute selectors:
```css
/* Light (default) */
.component-name { --bg: #fff; --color: #18181b; }

/* Dark */
[data-theme="dark"] .component-name { --bg: #18181b; --color: #f4f4f5; }
```

## Real Project Examples

| Component | CSS Lines Before | After (with custom props) |
|-----------|-----------------|--------------------------|
| `Button.astro` | 167 | ~80 |
| `InputText.astro` | 212 | ~90 |
| `Navbar.astro` | 340 | ~340 (preserved) |
| `BlogHero.astro` | 196 | ~196 |
| `FocusTaskItem.astro` | 174 | ~174 |
