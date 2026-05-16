# astro-extract-css

Extracts the inline `<style>` block of an Astro component into a separate CSS file colocated in the same folder. Identifies hardcoded values and refactors to CSS custom properties.

## When to Use This Workflow

Use when:
- A component has a `<style>` block with more than ~10 lines
- The user asks to "extract", "separate", or "clean up" a component's styles
- Preparing a component for the colocation pattern

## Workflow

### Step 1: Read the Target Component

Read the `.astro` file. In the `<style>` block, note:
- Line count
- `is:global` or `:global()` usage
- Hardcoded hex/rgb colors
- Repeated spacing/padding values
- Repeated border-radius values
- `@media` queries

### Step 2: Output Path

The `.css` file goes in the **same folder**:

```
Before:
src/components/ui/buttons/Button.astro   ← <style> 167 lines

After:
src/components/ui/buttons/Button/
├── Button.astro   ← frontmatter import
└── Button.css     ← extracted styles
```

### Step 3: Create `ComponentName.css`

Copy the `<style>` block content to the CSS file as-is first, then refactor.

### Step 4: Refactor to CSS Custom Properties

**Variant × Size explosion** (most common in this project):

```css
/* Before: 3× duplicated rules */
.ui-input--surface.ui-input--sz-sm { padding: 0.55rem 0.85rem; font-size: 0.85rem; }
.ui-input--surface.ui-input--sz-md { padding: 0.6rem 0.85rem; font-size: 0.9rem; }
.ui-input--surface.ui-input--sz-lg { padding: 0.75rem 1rem; font-size: 1rem; }

/* After: custom properties */
.ui-input--sz-sm { --input-py: 0.55rem; --input-px: 0.85rem; --input-fs: 0.85rem; }
.ui-input--sz-md { --input-py: 0.6rem; --input-px: 0.85rem; --input-fs: 0.9rem; }
.ui-input--sz-lg { --input-py: 0.75rem; --input-px: 1rem; --input-fs: 1rem; }
.ui-input--surface { --input-bg: #fff; --input-border: #d4d4d8; }
.ui-input { padding: var(--input-py) var(--input-px); font-size: var(--input-fs); background: var(--input-bg); }
```

**Repeated colors**:
```css
/* Before */
.btn { background: #2476ff; border-color: #2476ff; }
.btn:hover { background: #0d3fcc; }

/* After */
.btn { --btn-color: #2476ff; background: var(--btn-color); border-color: var(--btn-color); }
.btn:hover { --btn-color: #0d3fcc; }
```

**Dark mode pattern**:
```css
.component-name { --bg: #fff; --text: #18181b; }
[data-theme="dark"] .component-name { --bg: #18181b; --text: #f4f4f5; }
```

### Step 5: Update the `.astro` File

```astro
---
// Add at top of frontmatter
import "./ComponentName.css";

// rest of frontmatter unchanged
---

<!-- Remove <style> block entirely -->
```

## Project Targets

| Component | CSS Lines | Action |
|-----------|-----------|--------|
| `Navbar.astro` | 340 | Extract to `Navbar/Navbar.css` |
| `InputText.astro` | 212 | Extract + refactor variant×size explosion |
| `BlogHero.astro` | 196 | Extract to `BlogHero/BlogHero.css` |
| `FocusTaskItem.astro` | 174 | Extract to `FocusTaskItem/FocusTaskItem.css` |
| `Button.astro` | 167 | Extract + refactor variant×size explosion |
