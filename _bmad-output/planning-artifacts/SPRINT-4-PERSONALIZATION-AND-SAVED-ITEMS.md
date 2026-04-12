# Sprint 4: Personalization & Saved Items
## AI Catch-Up App

**Sprint Goal**: Close the personalization promise gap and deliver the missing "saved items" loop so users can find and revisit bookmarked content.

**Sprint Owner**: Bob (Scrum Master)  
**Date**: April 4, 2026  
**Dependency**: Sprints 1–3 complete  
**Status**: 🟡 In Progress  

> **Bob's Note**: This file is the source of truth for Sprint 4. I will update story statuses in `sprint-status.yaml` as each story moves through the cycle. Please flag any scope changes through me before touching the sprint plan.

---

## Why Sprint 4?

Sprint 1–3 delivered a compelling prototype, but two broken loops remain:

1. **Personalization lie** — Users select interests during onboarding, but the feed shows identical content to everyone. This breaks the core value proposition on day 2.
2. **Missing saved-items drawer** — The 🔖 bookmark button exists on every card, but saved content has no dedicated screen. Tap save → content disappears forever.

Sally (UX) and John (PM) confirmed these are the top two retention risks from the party review on April 4, 2026.

---

## Sprint 4 Stories

---

### S4-1: Onboarding Interest Selection Filters Feed
**Status**: `ready-for-dev`  
**Points**: 3  
**Owner**: Developer

**User Story**  
As a user who completed onboarding, I want my selected interests to automatically filter my home feed so that I only see content relevant to my choices from the start.

**Acceptance Criteria**
- [ ] When a user selects interest categories during onboarding, those selections are persisted to the Zustand store as `selectedInterests`
- [ ] The home feed on first open defaults to showing only content matching the user's selected interests
- [ ] If no interests are selected (or user skips), ALL content is shown (current behaviour preserved)
- [ ] A "Showing your interests" indicator is visible when a filter is active
- [ ] User can clear/change filters from category tabs without re-doing onboarding

**Dev Notes**
- `userProfile.selectedInterests` already exists in the store — confirm it is being written by `OnboardingScreen`
- `HomeScreen` already reads `selectedInterests` in `filteredArticles` — verify it actually applies the filter correctly (currently the `interestMatch` check may be bypassed)
- No new components required — wiring fix only
- Relevant files: `lib/store.ts`, `components/OnboardingScreen.tsx`, `components/HomeScreen.tsx`

---

### S4-2: Category Tabs Default to User Interests
**Status**: `backlog`  
**Points**: 2  
**Owner**: Developer

**User Story**  
As a user with saved interests, I want the category tabs to visually reflect my selections so that I can see at a glance which categories are "mine."

**Acceptance Criteria**
- [ ] On home screen load, the selected category tab defaults to the user's first selected interest (not "All") if interests exist
- [ ] Tabs for categories not in user interests are visually de-emphasised (opacity) but still clickable
- [ ] "All" tab shows all content; selecting any interest tab applies the interest filter
- [ ] State resets to "All" correctly if user has no saved interests

**Dev Notes**
- Extends S4-1 — complete S4-1 before starting this
- `selectedCategory` initial state in `HomeScreen` useState should derive from `userProfile.selectedInterests[0]` if available
- De-emphasis: apply `opacity-50` to non-interest tabs; do NOT hide them

---

### S4-3: Saved Items Screen
**Status**: `backlog`  
**Points**: 4  
**Owner**: Developer

**User Story**  
As a user who bookmarks articles and videos, I want a dedicated Saved Items screen so that I can find and revisit everything I've saved.

**Acceptance Criteria**
- [ ] A new `SavedScreen` component renders a list of all items where `item.saved === true`
- [ ] Screen is accessible from the top navigation (replace "Detail" nav item which is not a user-facing concept)
- [ ] Both article and video cards render correctly in the saved list using existing card styles
- [ ] Unsaving an item from this screen removes it from the list immediately (optimistic update)
- [ ] Empty state: friendly message and CTA to browse the feed when nothing is saved
- [ ] Screen shows count of saved items in the header ("3 Saved Items")

**Dev Notes**
- New file: `components/SavedScreen.tsx`
- Update `app/page.tsx` to add `saved` screen route and swap "Detail" nav icon for a `Bookmark` Lucide icon
- Read `contentItems.filter(i => i.saved)` from the store — no new store state needed
- Reuse existing card markup from `HomeScreen.tsx` — extract shared card into a component if needed for DRY (optional, not required)
- Relevant files: `app/page.tsx`, `lib/store.ts`, `components/HomeScreen.tsx`

---

### S4-4: Settings Screen Wired to State
**Status**: `backlog`  
**Points**: 3  
**Owner**: Developer

**User Story**  
As a user, I want my settings (category preferences, notification time) to actually save and affect the app so that my preferences are respected.

**Acceptance Criteria**
- [ ] Settings screen shows the 6 category checkboxes pre-populated from `userProfile.selectedInterests`
- [ ] Toggling a category checkbox updates `selectedInterests` in the store immediately
- [ ] A "Notification time" field saves a time preference to `userProfile.notificationTime` (string, e.g. "08:00")
- [ ] Changes persist across page reloads (Zustand persist already configured — verify it covers new fields)
- [ ] Success toast/message displays when settings are saved

**Dev Notes**
- Inspect current `components/SettingsScreen.tsx` — it likely renders static UI; wire it to the store
- Add `notificationTime` field to `userProfile` type in `lib/store.ts` if missing
- Use a simple controlled form; no external form library needed
- Relevant files: `components/SettingsScreen.tsx`, `lib/store.ts`

---

### S4-5: Read/Watched History in Saved Screen
**Status**: `backlog`  
**Points**: 2  
**Owner**: Developer

**User Story**  
As a user, I want to see my read/watched history alongside my saves so that I can track what I've consumed recently.

**Acceptance Criteria**
- [ ] Saved screen has two tabs: "Saved" (bookmarked items) and "History" (read/watched items)
- [ ] "History" tab shows all items where `item.read === true`, sorted newest first
- [ ] History items show a "✓ Read" or "✓ Watched" badge
- [ ] Tapping any history item opens the Detail screen
- [ ] Empty history state shown if nothing has been read yet

**Dev Notes**
- Extends S4-3 — complete S4-3 before starting this
- Tab switching is local state in `SavedScreen` (`useState`)
- Sort by `item.time` field (string); if sort is unreliable, a simple array reverse is acceptable for prototype
- No new store fields required

---

## Sprint 4 Success Criteria

**Functional**
- [ ] Onboarding interest selection visibly changes the default home feed
- [ ] Users can find all bookmarked content in one place
- [ ] Settings screen saves and applies changes
- [ ] Read/watched history is accessible

**Technical**
- [ ] TypeScript compilation without errors (`npm run build` passes)
- [ ] No regressions in Sprint 1–3 features
- [ ] Zustand persistence covers all new state fields

**User Experience** _(Sally's sign-off)_
- [ ] The personalization loop feels visibly active on first open
- [ ] Saved screen feels complete — not a placeholder
- [ ] Settings changes give immediate feedback

---

## Bob's Sprint Tracking Notes

> Update this section after each story completes.

| Story | Started | Completed | Notes |
|-------|---------|-----------|-------|
| S4-1  | —       | —         | Ready to start |
| S4-2  | —       | —         | Blocked on S4-1 |
| S4-3  | —       | —         | |
| S4-4  | —       | —         | |
| S4-5  | —       | —         | Blocked on S4-3 |

**Sprint Retrospective**: Scheduled after S4-5 completes. Bob to facilitate.
