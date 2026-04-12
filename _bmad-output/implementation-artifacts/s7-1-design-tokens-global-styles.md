---
story_key: s7-1-design-tokens-global-styles
sprint: 7
status: review
created: 2026-04-04
---

# S7-1 — Design Token System & Global Styles

**Story**
As a developer, I need a clean design token foundation so that every V2 component is built on consistent, maintainable values.

**Current State**
`app/globals.css` used a dark-first palette: `#020617` body background, `glass-card` dark styles, multiple accent colors (cyan, pink, amber, red), gradient text, fitness ring animation. `tailwind.config.js` had no custom color extensions.

## Acceptance Criteria

- [x] `app/globals.css` updated with V2 design tokens as CSS custom properties (--bg, --surface, --border, --border-strong, --text-1/2/3, --accent, --accent-light, --accent-dark, --success, --warning, --destructive)
- [x] Body background changed to `var(--bg)`, body text to `var(--text-1)`
- [x] `glass-card` class removed; `content-card` added using white surface + 1px `var(--border)` border, no box-shadow
- [x] All colored left-border accent variants removed (`accent-cyan`, `accent-pink`, `accent-red`, `accent-amber`)
- [x] `fitness-ring` gradient animation class removed
- [x] `gradient-text` class removed
- [x] New utility classes added: `.content-card`, `.content-card:hover`, `.content-card.read`, `.pill`, `.pill.active`, `.btn-primary`, `.btn-ghost`
- [x] `tailwind.config.js` extended with V2 color aliases mapping to CSS vars
- [x] `layout.tsx` themeColor updated from teal (#0f766e) to accent blue (#1D6AFF)

## Tasks/Subtasks

- [x] Task 1: Rewrite `app/globals.css` with V2 design tokens and utility classes
  - [x] Add `:root` CSS custom properties block with all 13 design tokens
  - [x] Update `body` base styles (background → var(--bg), color → var(--text-1))
  - [x] Replace `glass-card` → `content-card` class
  - [x] Remove: `accent-cyan`, `accent-pink`, `accent-red`, `accent-amber` variants
  - [x] Remove: `fitness-ring`, `gradient-text` classes
  - [x] Remove: `nav-surface`, `nav-pill`, `nav-pill-active`, `badge-*` classes
  - [x] Add: `.pill` and `.pill.active` classes
  - [x] Add: `.btn-primary` and `.btn-ghost` classes
  - [x] Keep: keyframe animations (`fade-in-up`, `pulse`) and `scrollbar-hide` utility
- [x] Task 2: Update `tailwind.config.js` with V2 color aliases
- [x] Task 3: Update `layout.tsx` themeColor to accent blue (#1D6AFF)
- [x] Task 4: Validate with `next build` (lint command broken in Next.js 16 CLI; build used as equivalent gate — passes cleanly in 3.1s, TypeScript check passes)

## Dev Notes

- No test framework configured in project — `next build` used as validation gate ✓
- Inter font already imported in layout.tsx via `next/font/google` — no change needed
- `next lint` CLI broken in Next 16.2.2 (treats "lint" as directory path); `next build` with TypeScript check is equivalent
- Did NOT touch `lib/store.ts` or any component file

## Dev Agent Record

### Implementation Plan
1. Rewrote globals.css: removed all dark-palette classes, added V2 tokens + new utility classes
2. Updated tailwind.config.js: V2 color aliases via CSS var references
3. Updated layout.tsx: themeColor only
4. Validated: `next build` passes cleanly (3.1s compile, TypeScript clean, 3/3 static pages generated)

### Completion Notes
- ✅ All 13 design tokens defined in `:root`
- ✅ `content-card` replaces `glass-card` — white surface, 1px border, no shadow, read-state opacity
- ✅ `.pill` / `.pill.active` for category filters
- ✅ `.btn-primary` / `.btn-ghost` for CTA and action buttons
- ✅ `scrollbar-hide` utility preserved (used by feed and pill-row)
- ✅ Keyframe animations preserved (`fade-in-up`, `pulse`)
- ✅ `tailwind.config.js` color aliases enable `bg-accent`, `text-text-2`, etc. in components
- ✅ `layout.tsx` themeColor updated to #1D6AFF

## File List

- `ai-catchup-app/app/globals.css`
- `ai-catchup-app/tailwind.config.js`
- `ai-catchup-app/app/layout.tsx`

## Change Log

- 2026-04-04: S7-1 complete — V2 design token system and global styles. Removed all dark-palette classes (glass-card, fitness-ring, gradient-text, accent-*, badge-*, nav-surface/pill variants). Added content-card, pill, btn-primary, btn-ghost. Updated tailwind config with V2 color aliases. themeColor updated to accent blue.
