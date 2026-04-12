# Sprint 8 — Demo Readiness & UAT Prep
## AI Catch-Up App

**Sprint Goal**: Polish the app for a client demo and UAT. Every user flow must work cleanly end-to-end on a fresh device with no crashes, no placeholder content, and no dead links.

**Status**: backlog
**Created**: 2026-04-05
**Owner**: Bob (Scrum Master)
**Audience**: Client demo + UAT
**Reference**: Sprint 7 code review deferred items + demo gap analysis

---

## Sprint Rules

- ✅ No new features — this sprint is demo stabilisation only
- ✅ All store logic changes must be minimal and targeted (fix bugs only)
- ✅ Each story must be verified with a manual walkthrough on fresh localStorage state
- ✅ `next build` must pass clean after every story
- ✅ Priority order: S8-1 → S8-2 → S8-3 → S8-4 → S8-5

---

## Stories

---

### S8-1 — Mock Data Polish (URLs + Key Takeaways)

**Story**
As a client watching a demo, I want every article card to link to a real source URL and show relevant Key Takeaways, so the app feels like a real product rather than a placeholder.

**Current State**
- "Read full article ↗" link resolves to `article.url ?? article.sourceUrl ?? '#'` — mock data has neither field, so all links go to `#`
- Key Takeaways block shows identical hardcoded bullets on every article

**Acceptance Criteria**
- [ ] Every article in mock data has a `url` field pointing to a real, publicly accessible article URL (use the source domain — ArXiv, MIT, Nature, etc.)
- [ ] Every article has a `takeaways` array with 3 unique bullets specific to that article's content
- [ ] `DetailScreen` renders `takeaways` from `article.takeaways` (falls back to generic bullets if field absent)
- [ ] "Read full article ↗" opens the real URL in a new tab
- [ ] Videos show "Watch on YouTube ↗" link using `https://youtube.com/watch?v={videoId}`

**Dev Notes**
- Mock data is in `lib/store.ts` — search for `contentItems` initial state
- Do not restructure the data shape — add `url` and `takeaways` fields only
- Reference: existing article titles + sources to find matching real URLs

---

### S8-2 — Dark Mode Full Wiring

**Story**
As a client being demoed the "You" screen, I want the dark mode toggle to actually switch the app to a dark theme, so the feature feels complete.

**Current State**
- Toggle in `SettingsScreen` calls `document.documentElement.classList.toggle('dark', next)` and calls `updateProfile({ theme: 'dark' | 'light' })`
- No `dark:` CSS variable overrides exist anywhere — flipping the class does nothing visually

**Acceptance Criteria**
- [ ] `app/globals.css` has a `html.dark` block that overrides all design tokens:
  - `--bg: #0F1117`
  - `--surface: #1A1D27`
  - `--border: #2A2D3A`
  - `--border-strong: #3A3D4A`
  - `--text-1: #F0EEE9`
  - `--text-2: #9B9790`
  - `--text-3: #5A5754`
- [ ] On toggle, all screens visually switch (bg, cards, text, nav) — no hardcoded hex colours escape the token system
- [ ] Dark mode state persists: on page reload, read `userProfile.theme` from Zustand (persisted) and apply `dark` class in `app/layout.tsx` or `page.tsx` before first render
- [ ] Toggle shows correct on/off state when returning to You screen

**Dev Notes**
- Because Zustand persists to localStorage, `userProfile.theme` survives reload
- Apply the class server-safe: use a `useEffect` in `page.tsx` that reads `userProfile.theme` on mount
- Check all inline style hex colours in components — replace any that should respond to dark mode with CSS var equivalents

---

### S8-3 — Onboarding Re-entry & Interest Editing

**Story**
As a client exploring the "You" screen, I want "Edit interests" to actually open the interest selection, so the preferences feel editable rather than decorative.

**Current State**
- "Edit interests" in `SettingsScreen` sets `editingInterests = true` — shows inline checkboxes ✅ (this works)
- "Change level" shows inline radio cards ✅ (this works)
- BUT: after editing interests in onboarding (first-time flow), returning to You screen sometimes shows stale interest list because `OnboardingScreen` saves to store via `updateProfile` but doesn't also update localStorage `userName`

**Acceptance Criteria**
- [ ] "Edit interests" inline editor works and saves correctly — verify by: edit → Done → exit to home → return to You → interests reflect change ✅
- [ ] "Change level" inline editor works and saves correctly — same verification path ✅
- [ ] Onboarding step 3 (Name): saving name calls `localStorage.setItem('userName', trimmed)` AND the You screen header shows the updated name without requiring a page reload
- [ ] You screen header name updates reactively when localStorage changes (use a custom event or re-read on focus)
- [ ] Empty state: if no interests selected, You screen shows "None selected" and "Edit interests" is prominent

**Dev Notes**
- `SettingsScreen` reads `userName` from localStorage in `useEffect` only on mount — add a `storage` event listener to re-read if it changes
- Verify the interest checkbox inline edit state is reset when navigating away and back

---

### S8-4 — Store Stability (Deferred Code Review Fixes)

**Story**
As a developer, I want the 8 deferred store edge cases fixed so the app doesn't crash or behave unexpectedly during a live client demo.

**Current State**
8 items deferred from Sprint 7 code review — all in `lib/store.ts`:
1. Empty contentItems crashes fitness logic (null check missing)
2. Streak calculation with invalid date strings (Invalid Date from corrupted localStorage)
3. `updateStreak` called synchronously from multiple actions (potential race)
4. Achievement check race condition (stale state in setTimeout)
5. Reset progress doesn't re-trigger onboarding screen navigation
6. Mark video watched fires on every iframe reload (no guard)
7. Expertise level undefined after persisted state migration
8. Weekly fitness history truncated without guard (no NaN protection)

**Acceptance Criteria**
- [ ] `categoriesEngaged` null/undefined guarded before `.length` call
- [ ] `new Date(lastLoginDate)` validated with `isFinite()` before arithmetic — falls back to today if invalid
- [ ] `markVideoWatched` guarded so it only fires once per article session (use a ref or `alreadyWatched` check)
- [ ] `resetProgress()` navigates to `'onboarding'` screen after reset (call `setCurrentScreen('onboarding')` in store or handle in page.tsx via a store subscription)
- [ ] `expertiseLevel` migration: if undefined in persisted state, defaults to `'intermediate'` on load
- [ ] `fitnessHistory` slice guarded: ensure no NaN values enter the array before `.slice(-7)`
- [ ] All `setTimeout` achievement checks use `get()` (fresh state) not stale closure — verify existing code does this

**Dev Notes**
- `lib/store.ts` is no longer read-only this sprint — targeted fixes only
- Do not restructure the store shape or add new top-level fields
- Run `next build` after changes — TypeScript will catch type errors

---

### S8-5 — Demo Clean-Slate Experience

**Story**
As a demo presenter, I want a reliable way to reset the app to a fresh new-user state so every client demo starts from a clean onboarding flow, with no leftover data from previous sessions.

**Current State**
- `resetProgress()` in store clears progress but leaves `onboardingComplete = false` without navigating
- `localStorage.getItem('userName')` persists across resets — new-user experience is broken
- No easy way for the presenter to trigger a clean demo reset

**Acceptance Criteria**
- [ ] `resetProgress()` also clears `localStorage.removeItem('userName')` so the name is gone after reset
- [ ] After `resetProgress()`, app navigates to `'onboarding'` (handled in S8-4, verify here)
- [ ] "Clear reading history" in You screen now acts as full demo reset — confirm dialog updated to: "This will reset all progress and return to onboarding. Continue?"
- [ ] Fresh onboarding flow: Step 1 → Step 2 → Step 3 → Home — verified end-to-end with no errors
- [ ] Home screen after onboarding shows personalised greeting with user's name and correct category filter pre-selected to their chosen interests
- [ ] All 5 bottom nav tabs reachable and functional from fresh state

**Dev Notes**
- Coordinate with S8-4 (reset navigation) — implement together if possible
- Verify the full demo script manually: Reset → Onboard → Browse feed → Open article → Bookmark → Check Saved → Check Stats → Check Leaderboard → Check You

---

## Story Sequencing

```
S8-1 (Mock data) ──────────────────────────────── independent
S8-2 (Dark mode) ──────────────────────────────── independent
S8-3 (Onboarding re-entry) ────────────────────── independent
S8-4 (Store stability) ────► S8-5 (Clean slate)
```

S8-1, S8-2, S8-3 can run in parallel.
S8-5 depends on S8-4 (reset navigation fix).

---

## Definition of Done

- [ ] All AC checkboxes ticked
- [ ] `next build` passes clean
- [ ] Manual walkthrough completed on fresh localStorage state (Ctrl+Shift+J → Application → Clear storage → hard refresh)
- [ ] No console errors during the demo script flow
- [ ] Demo script: Reset → Onboard → Browse → Article → Bookmark → Saved → Stats → Leaderboard → You → Dark mode → Reset
