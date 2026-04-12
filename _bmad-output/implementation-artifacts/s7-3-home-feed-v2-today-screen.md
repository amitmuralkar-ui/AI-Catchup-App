---
story_key: s7-3-home-feed-v2-today-screen
sprint: 7
status: review
created: 2026-04-04
---

# S7-3 — Home Feed V2 (Today Screen)

**Story**
As a returning user, I want a calm, editorial reading feed that shows me what's new today without visual noise, so I can focus on the content.

## Acceptance Criteria

- [x] Header: personalized greeting + date/item count subtitle, no progress bar, no cooling banner, var(--bg) background
- [x] Category filter pills using .pill / .pill.active classes
- [x] Content cards: .content-card, no colored borders, no ALL CAPS badges, no +N PTS
- [x] Card layout: category + read time (top) / title / summary (2-line) / source + read checkmark (footer)
- [x] Read state: opacity 0.65 via .content-card.read
- [x] Bottom nav: Today/Leaderboard/Stats/Saved/You labels; accent active, text-3 inactive; white bg
- [x] Cooling alert removed from header
- [x] Background var(--bg) throughout

## Tasks/Subtasks

- [x] Task 1: Rewrite `components/HomeScreen.tsx`
  - [x] Remove getBadgeType, getBadgeColor, getPoints helpers
  - [x] Remove progressPercent, isCoolingBannerDismissed state, cooling banner
  - [x] Remove getCoolingCategories() call
  - [x] Add greeting from localStorage('userName'), time-of-day aware
  - [x] Add date + item count subtitle
  - [x] Replace glass-card with content-card
  - [x] Card: category+time meta / title / summary / source+read footer
  - [x] Read state via content-card.read class
  - [x] Update bottom nav labels and styling
- [x] Task 2: Validate with `next build`

## Dev Agent Record

### Completion Notes
- ✅ Personalized greeting: time-of-day aware (morning/afternoon/evening), name from localStorage
- ✅ Date + item count subtitle (filtered count updates with active category)
- ✅ Category pills: .pill / .pill.active classes, interests dimmed at 0.4 opacity if not in user's selection
- ✅ content-card: no colored borders, no ALL CAPS badges, no +N PTS
- ✅ Card layout: [Category · X min read] / title 16px/600 / 2-line clamped summary / source + ✓ read footer
- ✅ Video items: Video icon inline in meta row, duration formatted as "X min video", channelName as source
- ✅ Read state: .content-card.read → opacity 0.65
- ✅ Cooling alert fully removed (no state, no component, no getCoolingCategories() call)
- ✅ Bottom nav: Today/Leaderboard/Stats/Saved/You, white surface bg, 1px top border, accent/text-3 states
- ✅ NavItem extracted as local component for clean reuse
- ✅ Sliders icon replaced with Bookmark for Saved tab (semantic improvement within scope)
- ✅ next build passes clean (2.8s)

## File List

- `ai-catchup-app/components/HomeScreen.tsx`

## Change Log

- 2026-04-04: S7-3 complete — HomeScreen fully rewritten as V2 Today feed. Removed badge system, progress bar, cooling banner, points display. Added personalized greeting, content-card feed, clean category pills, updated bottom nav.
