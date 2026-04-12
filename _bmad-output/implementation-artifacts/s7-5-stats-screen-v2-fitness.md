---
story_key: s7-5-stats-screen-v2-fitness
sprint: 7
status: review
created: 2026-04-04
---

# S7-5 — Stats Screen V2 (Fitness)

**Story**
As a user checking my progress, I want a clean stats view that shows my fitness score, coverage, and challenges without dark backgrounds or animated rings, so I can review my AI learning at a glance.

## Acceptance Criteria

- [x] Header: "Your AI Fitness" title, week label subtitle, 1px divider below
- [x] Score block: 56px/700 fitness score number, "Fitness Score" label, trend line (↑/↓ pts from last week) using fitnessHistory
- [x] This Week section: articles read, videos watched, streak — MetricRow pattern with 1px dividers
- [x] Coverage by Topic: per-category progress bars, warning color for cooling categories, tap-to-navigate nudge button
- [x] Challenges: card-style blocks with title, description, progress (N/target), progress bar (success green when done)
- [x] Background var(--bg) throughout
- [x] No fitness-ring animation, no achievements section, no gradient backgrounds
- [x] page.tsx: import StatsScreen, replace FitnessScreen render case, pass onNavigateToCategory

## Tasks/Subtasks

- [x] Task 1: Create `components/StatsScreen.tsx` with SectionHeader, MetricRow, CoverageBar helpers
- [x] Task 2: Update `app/page.tsx` — replace FitnessScreen import with StatsScreen
- [x] Task 3: Validate with `next build`

## Dev Agent Record

### Completion Notes
- ✅ StatsScreen.tsx created from scratch (FitnessScreen.tsx not modified)
- ✅ SectionHeader: 11px/600 uppercase var(--text-3) labels
- ✅ MetricRow: flex row with 1px bottom border dividers
- ✅ CoverageBar: 5px height, accent fill, warning fill for cooling categories
- ✅ Score block: 56px number + trend arrow using fitnessHistory[last-2] diff
- ✅ Coverage uses userProfile.selectedInterests (falls back to all CATEGORY_LABELS keys)
- ✅ Challenges: Generalist (4 cats), Deep Diver (5 articles in primary), Video Learner (2 videos)
- ✅ Cooling tap-through via onNavigateToCategory prop → navigates to home feed
- ✅ page.tsx updated: StatsScreen import, case 'fitness' renders StatsScreen with onNavigateToCategory
- ✅ next build clean (3.3s)

## File List

- `ai-catchup-app/components/StatsScreen.tsx`
- `ai-catchup-app/app/page.tsx`

## Change Log

- 2026-04-04: S7-5 complete — StatsScreen V2. Score block, This Week metrics, Coverage bars, Challenge cards. FitnessScreen replaced in page.tsx routing.
