---
story_key: s7-6-leaderboard-screen-v2
sprint: 7
status: review
created: 2026-04-04
---

# S7-6 — Leaderboard Screen V2

**Story**
As a user, I want to see my rank among peers in a clean, glanceable view that motivates without triggering competitive anxiety.

## Acceptance Criteria

- [x] Header: "Leaderboard" (26px/700) + "This week · [N] readers" (label muted)
- [x] Your rank block: accent-light bg, rgba(29,106,255,0.2) border, "Your rank: #N" 13px/700 accent, "[N] pts · Top N%" 11px/400 accent
- [x] Rankings list: "TOP RANKINGS" section header, top 5 entries as MetricRow pattern (rank #, name, pts)
- [x] Rows separated by 1px var(--border) bottom border
- [x] Gap indicator: dashed border-strong top border + centered "· · ·" micro text
- [x] User's surrounding rows (±2 from user): same row style
- [x] User's own row: accent-light bg, rounded 6px, accent color for all text fields
- [x] No trophy emoji per entry
- [x] No glow or highlight animation on load
- [x] No dark card styling (glass-card, nav-surface, nav-pill removed)
- [x] Background var(--bg) throughout

## Tasks/Subtasks

- [x] Task 1: Rewrite `components/LeaderboardScreen.tsx`
- [x] Task 2: Validate with `next build`

## Dev Agent Record

### Completion Notes
- ✅ Full rewrite — removed dark bg-slate-950, glass-card, nav-surface, nav-pill, avatarPalette, hashColor, tab state
- ✅ Your rank block: accent-light with rgba border, rank + pts + percentile in accent
- ✅ Top 5 rows: rank (text-3, right-aligned) / name (text-1 flex-1) / score (text-2)
- ✅ Gap indicator: dashed border-strong divider + "· · ·" centered
- ✅ Surrounding ±2 rows generated from userProfile.fitnessScore ± 2/4 pts
- ✅ User's own row: accent-light bg, rounded 6px, all text in accent
- ✅ TOTAL_READERS = 247; percentile calculated relative to that pool
- ✅ next build clean (3.5s)

## File List

- `ai-catchup-app/components/LeaderboardScreen.tsx`

## Change Log

- 2026-04-04: S7-6 complete — LeaderboardScreen V2. Removed dark styling, added your-rank accent block, top-5 rows, gap indicator, surrounding rows pattern.
