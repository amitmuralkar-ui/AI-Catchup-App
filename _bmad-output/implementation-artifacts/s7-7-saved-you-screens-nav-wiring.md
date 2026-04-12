---
story_key: s7-7-saved-you-screens-nav-wiring
sprint: 7
status: review
created: 2026-04-04
---

# S7-7 — Saved Screen V2 + You (Profile) Screen V2 + Nav Wiring

**Story**
As a user, I want my saved articles list and profile/settings screen to match the V2 aesthetic, and I want the bottom navigation labels to reflect the new naming conventions.

## Acceptance Criteria

**Saved Screen:**
- [x] Header: "Saved" (26px/700) + "[N] items" (label muted)
- [x] Cards: .content-card pattern — category + read time (meta) / title / source + × remove button (footer)
- [x] Remove button: var(--text-3) default, var(--destructive) on hover
- [x] Empty state: "No saved articles yet. Bookmark an article to see it here."
- [x] Background: var(--bg)

**You (Profile/Settings) Screen:**
- [x] Header: "You" (26px/700) + "[name] · [expertise label] level"
- [x] Interests section: white card with comma-separated interests; "Edit interests" accent link opens inline checkbox editor
- [x] Expertise Level section: current level shown; "Change level" accent link opens inline radio selector
- [x] Notifications section: "Daily brief at 8:00 AM" toggle + "Weekly summary" toggle (40×22px pill)
- [x] App section: "Dark mode" toggle (flips `dark` class on `<html>`) + "Clear reading history" destructive text with chevron
- [x] No AI Fitness Score block, no streak display
- [x] Background: var(--bg)

**Nav Wiring (page.tsx):**
- [x] Desktop nav labels updated: Today / Saved / Leaderboard / Stats / You
- [x] Desktop nav: nav-surface/nav-pill/nav-pill-active removed; replaced with V2 inline styles (accent-light bg + accent color when active)
- [x] Loading bg: bg-slate-950 → var(--bg)
- [x] Outer container bg: var(--bg)
- [x] Removed unused completeOnboarding import and handleOnboardingComplete function
- [x] Removed unused cat parameter from onNavigateToCategory callback

## Tasks/Subtasks

- [x] Task 1: Rewrite `components/SavedScreen.tsx`
- [x] Task 2: Rewrite `components/SettingsScreen.tsx` as "You" screen
- [x] Task 3: Update `app/page.tsx` — nav cleanup, bg fix, label updates
- [x] Task 4: Validate with `next build`

## Dev Agent Record

### Completion Notes
- ✅ SavedScreen: content-card feed of saved items, × remove via toggleSaveArticle/toggleSaveVideo, empty state, var(--bg)
- ✅ SettingsScreen: renamed to "You"; name from localStorage; inline interest editor (checkbox); inline expertise editor (radio); toggle rows for notifications + dark mode; destructive clear history row
- ✅ Dark mode toggle: `document.documentElement.classList.toggle('dark')`
- ✅ page.tsx desktop nav: replaced nav-surface/nav-pill/nav-pill-active with inline styles using var(--surface)/var(--border)/var(--accent-light)/var(--accent)
- ✅ Removed `completeOnboarding` import + `handleOnboardingComplete` function (unused in V2 — OnboardingScreen calls store directly)
- ✅ next build clean (3.4s)

## File List

- `ai-catchup-app/components/SavedScreen.tsx`
- `ai-catchup-app/components/SettingsScreen.tsx`
- `ai-catchup-app/app/page.tsx`

## Change Log

- 2026-04-04: S7-7 complete — SavedScreen V2 (content-card feed + remove), SettingsScreen V2 "You" (inline editors, toggles, dark mode), page.tsx V2 desktop nav and bg cleanup. Sprint 7 complete.
