# Sprint 7 — Minimalist UX Redesign (V2)
## AI Catch-Up App

**Sprint Goal**: Replace the current dark-heavy UI with the approved V2 minimalist design — editorial light palette, single accent color, typography-first cards, gamification confined to the Stats screen. Every screen is redesigned; zero backend or store changes required.

**Status**: backlog  
**Created**: 2026-04-04  
**Owner**: Bob (Scrum Master)  
**UX Reference**: `_bmad-output/planning-artifacts/UX-PROTOTYPE-MINIMALIST-V2.md`  
**HTML Prototype**: `_bmad-output/planning-artifacts/ux-prototype-v2.html`  
**PRD Version**: 1.2 (UX section updated)  
**Architecture**: No changes required (Winston confirmed v1.2)

---

## Sprint Rules

- ✅ All store logic (`lib/store.ts`) is **read-only** this sprint — no store changes
- ✅ All API / data contracts unchanged
- ✅ Implement design tokens in S7-1 **before** touching any component
- ✅ Each story must reference the HTML prototype for visual fidelity
- ✅ No new feature additions — this sprint is visual redesign only
- ✅ Dark mode toggle in the You screen should flip a `dark` class on `<html>` — implement last (S7-7)

---

## Stories

---

### S7-1 — Design Token System & Global Styles

**Story**  
As a developer, I need a clean design token foundation so that every V2 component is built on consistent, maintainable values.

**Current State**  
`app/globals.css` uses a dark-first palette: `#020617` body background, `glass-card` dark styles, multiple accent colors (cyan, pink, amber, red), gradient text, fitness ring animation. `tailwind.config.js` has no custom color extensions.

**Acceptance Criteria**
- [ ] `app/globals.css` updated with V2 design tokens as CSS custom properties:
  ```css
  --bg: #FAFAF9
  --surface: #FFFFFF
  --border: #E8E5E0
  --border-strong: #C8C4BE
  --text-1: #1A1917
  --text-2: #6B6762
  --text-3: #A09C98
  --accent: #1D6AFF
  --accent-light: #EEF3FF
  --accent-dark: #1452CC
  --success: #16A34A
  --warning: #D97706
  --destructive: #DC2626
  ```
- [ ] Body background changed to `var(--bg)`, body text to `var(--text-1)`
- [ ] `glass-card` class removed or replaced with `content-card` using white surface + 1px `var(--border)` border, no box-shadow
- [ ] All colored left-border accent variants removed (`accent-cyan`, `accent-pink`, `accent-red`, `accent-amber`)
- [ ] `fitness-ring` gradient animation class removed
- [ ] `gradient-text` class removed
- [ ] New utility classes added:
  - `.content-card` — white surface, 1px border, border-radius 10px
  - `.content-card:hover` — border-color transitions to `var(--border-strong)`
  - `.content-card.read` — opacity 0.65
  - `.pill` — category filter pill (default state)
  - `.pill.active` — category filter pill (selected state, accent border + light bg)
  - `.btn-primary` — full-width accent blue button
  - `.btn-ghost` — transparent, border, muted text
- [ ] `tailwind.config.js` extended with V2 color aliases mapping to CSS vars (optional but preferred for Tailwind consistency)
- [ ] `body` font changed to `Inter` via Google Fonts import in `app/layout.tsx`

**Dev Notes**
- Open `_bmad-output/planning-artifacts/ux-prototype-v2.html` in browser — all token values are in the `<style>` block at top
- Remove all Tailwind `bg-slate-*`, `border-slate-*`, `text-slate-*` utilities from components in subsequent stories
- Do NOT change `lib/store.ts` or any component logic in this story

---

### S7-2 — Onboarding Screen V2 (3-Step Wizard)

**Story**  
As a new user, I want a calm, focused onboarding experience that gets me to my personalized brief in under 2 minutes, without being overwhelmed by too many choices at once.

**Current State**  
`components/OnboardingScreen.tsx` shows all 6 interest cards simultaneously with gradient backgrounds, emoji icons, and scale-on-select animation. Step 2 (expertise) shown on a separate state but same card style.

**Acceptance Criteria**
- [ ] Onboarding redesigned as a 3-step wizard: **Interests → Expertise → Name**
- [ ] **Step indicator**: 3 dots at top — active dot is wider pill (18px × 6px accent blue), inactive dots are 6px circles (`var(--border-strong)`)
- [ ] **Step 1 — Interests**:
  - Title: "What kind of AI coverage matters to you?" (26px/700)
  - Subtitle: "Select all that apply — you can change this anytime." (muted label)
  - 6 option cards, each with: checkbox (left) + label (16px/500) + micro description (muted)
  - Selected card: `var(--accent)` border (1.5px) + `var(--accent-light)` background; checkbox fills accent blue with white checkmark
  - Labels (no emoji): Core AI & Models · Industry Applications · Business & Productivity · Creative & Media · Research & Science · Ethics & Policy
  - Continue button: disabled until ≥1 selected
- [ ] **Step 2 — Expertise**:
  - Title: "How deep do you want to go?"
  - Subtitle: "We tailor the summary depth to your level."
  - 3 single-select radio cards:
    1. "Give me the highlights" — maps to `expertiseLevel: 'beginner'`
    2. "Balanced depth" — maps to `expertiseLevel: 'intermediate'`
    3. "Full technical detail" — maps to `expertiseLevel: 'expert'`
  - Radio circle replaces checkbox; same selected state styling
- [ ] **Step 3 — Name**:
  - Title: "What should we call you?"
  - Single text input, auto-focused, placeholder "Your name"
  - Saves to `userProfile.name` (or appropriate store field)
  - CTA button copy: "Start my briefing" (instead of "Get Started")
- [ ] Back button visible on Steps 2 and 3 (top-left, icon + "Back" label, muted)
- [ ] Transitions between steps: simple opacity fade (150ms), no slide or scale
- [ ] No emoji anywhere in onboarding
- [ ] No gradient card backgrounds
- [ ] Background: `var(--bg)` (#FAFAF9), cards: white surface

**Dev Notes**
- Keep `updateProfile()` and `completeOnboarding()` store calls — logic unchanged
- Notification preference step is **removed** from onboarding; it lives in the You (Settings) screen
- Reference: HTML prototype screens 1 & 2

---

### S7-3 — Home Feed V2 (Today Screen)

**Story**  
As a returning user, I want a calm, editorial reading feed that shows me what's new today without visual noise, so I can focus on the content.

**Current State**  
`components/HomeScreen.tsx` has a sticky dark header (`bg-slate-950/95`) with a 4xl title, scrollable category pills row, a progress bar, and an amber cooling alert banner. Feed cards use `glass-card` with colored left borders, ALL CAPS badge labels, and `+N PTS` point displays.

**Acceptance Criteria**
- [ ] **Header** (non-sticky):
  - Greeting: "Good morning, [name]." — display font 26px/700, `var(--text-1)`
  - Subtitle: "April [date] · [N] items today" — label 12px/500, `var(--text-2)`
  - No progress bar in header
  - No cooling banner in header
  - Background: `var(--bg)` — no backdrop blur, no dark overlay
- [ ] **Category filter pills** (scrollable row below a 1px divider):
  - Default pill: 12px/500, `var(--border)` border, `var(--bg)` background, `var(--text-2)` label
  - Active pill: `var(--accent)` border, `var(--accent-light)` background, `var(--accent)` label
  - Pills: All · Core AI · Industry · Business · Research · Creative · Ethics
- [ ] **Content cards** (replace `glass-card`):
  - White surface (`var(--surface)`) with 1px `var(--border)` border, border-radius 10px
  - On hover: border transitions to `var(--border-strong)` (no transform, no shadow)
  - Card layout:
    - Row 1: `[Category] · [X min read]` — 11px/400, `var(--text-3)`
    - Row 2: Article title — 16px/600, `var(--text-1)`, line-height 1.35
    - Row 3: 2-line summary — 13px/400, `var(--text-2)`, line-clamp 2
    - Row 4 (footer): Source name (left) — 11px/400, `var(--text-3)` | Read checkmark (right, `var(--success)`) when read
  - Read state: `opacity: 0.65` — no other change
  - **No** colored left borders
  - **No** ALL CAPS badge type labels (MAJOR RELEASE, TUTORIAL, etc.)
  - **No** `+N PTS` point display
- [ ] **Bottom navigation** labels updated:
  - Home → **Today**
  - Trophy → **Leaderboard**
  - BarChart3 → **Stats**
  - Sliders → **Saved**
  - User → **You**
  - Active nav item: icon + label in `var(--accent)`
  - Inactive: icon + label in `var(--text-3)`
  - Nav bar: white background, 1px top border — no dark overlay
- [ ] **Cooling category alert** removed from the home header entirely (it now lives on the Stats screen only)
- [ ] Background: `var(--bg)` throughout

**Dev Notes**
- `getBadgeType()` and `getBadgeColor()` helper functions can be removed from this component
- `getPoints()` helper function can be removed from this component
- `progressPercent` and progress bar state can be removed
- `isCoolingBannerDismissed` state can be removed
- `getCoolingCategories()` still called in store — used by Stats screen (S7-5); remove the call from HomeScreen
- Article filtering logic and `selectedCategory` state unchanged
- Reference: HTML prototype screen 3

---

### S7-4 — Article Detail Screen V2

**Story**  
As a user reading an article summary, I want a clean, comfortable reading view with clear actions so I can absorb content without visual distraction.

**Current State**  
`components/DetailScreen.tsx` — exact current state unknown; review before implementing.

**Acceptance Criteria**
- [ ] **Back navigation**: left arrow icon + category name as breadcrumb — 12px/500, `var(--text-2)`; 1px divider below
- [ ] **Title**: 22px/700, `var(--text-1)`, generous line-height (1.3)
- [ ] **Metadata row**: `[Source] · [Date] · [X min read]` — 11px/400, `var(--text-3)`; 1px divider below
- [ ] **Body text**: 15px/400, `var(--text-2)`, line-height 1.7 — full summary text
- [ ] **Key Takeaways block**:
  - Background: `var(--accent-light)`, border: 1px `rgba(29,106,255,0.15)`, border-radius 6px, padding 12px 14px
  - Header label: "Key Takeaways" — 12px/600, `var(--accent)`
  - Bullet list: 13px/400, `var(--text-1)`, 4px bottom margin per item
- [ ] **"Read full article ↗"** — accent blue text link (12px/600), not a button
- [ ] **Action row**: Two ghost buttons side by side — "Bookmark" and "Share"
  - Ghost button: transparent background, 1px `var(--border)` border, `var(--text-2)` label
  - On hover: border transitions to `var(--border-strong)`
- [ ] **No** difficulty badge
- [ ] **No** "+N PTS earned" toast or animation
- [ ] **No** category color accent bar at top
- [ ] Background: `var(--bg)`

**Dev Notes**
- Read `components/DetailScreen.tsx` fully before starting
- Keep all existing prop interfaces and navigation callbacks unchanged
- Reference: HTML prototype screen 4

---

### S7-5 — Stats Screen V2 (formerly FitnessScreen)

**Story**  
As a user, I want a calm weekly review of my AI learning progress — fitness score, coverage by topic, and challenges — all in one place, without it feeling like a gaming dashboard.

**Current State**  
`components/FitnessScreen.tsx` uses `bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900` background, teal fitness ring animation (`fitness-ring` CSS class), and dark card styling throughout.

**Acceptance Criteria**
- [ ] **File renamed**: `FitnessScreen.tsx` → `StatsScreen.tsx`; all imports updated in `app/page.tsx` (or wherever it's consumed)
- [ ] **Header**: "Your AI Fitness" (display 26px/700) + "Week of [date range]" (label muted)
- [ ] **Score block** (centered, below first divider):
  - Score number: 56px/700, `var(--text-1)`, letter-spacing -2px
  - Label below: "Fitness Score" — 13px/500, `var(--text-2)`
  - Trend line: "↑ N pts from last week" — 13px/500, `var(--success)` (or `var(--warning)` if negative)
  - **No** teal glowing ring animation — just the number
- [ ] **This Week section** (below second divider):
  - Section header: "THIS WEEK" — 11px/600, uppercase, letter-spacing 0.07em, `var(--text-3)`
  - 3 metric rows: Articles read · Videos watched · Streak
  - Each row: label left (15px/400), value right (12px/600)
  - Rows separated by 1px `var(--border)` bottom border
- [ ] **Coverage by Topic section**:
  - Section header: "COVERAGE BY TOPIC"
  - One bar per user interest category:
    - Label row: category name (left, 12px/500) + percentage (right, 12px/600)
    - Bar: 5px height, `var(--border)` track, `var(--accent)` fill, border-radius 3px
    - Cooling categories: label + percentage in `var(--warning)`, bar fill in `var(--warning)`
  - Cooling category inline nudge (text only, below the bar): "[Category] is cooling — tap to catch up." — 12px/500, `var(--warning)`; tap navigates to Home filtered to that category
- [ ] **Challenges section**:
  - Section header: "CHALLENGES"
  - Challenge cards: white surface, 1px border, border-radius 10px, padding 14px 16px
  - Each card: title (12px/600, `var(--text-1)`) + description (11px/400, `var(--text-3)`) + progress count (right) + progress bar (5px, same bar style as coverage)
  - Completed: progress count in `var(--success)` with ✓; bar fill in `var(--success)`
- [ ] **No** gradient background
- [ ] **No** `fitness-ring` animation
- [ ] **No** achievement badge display (achievements are a premium feature; the screen stays focused on the weekly view)
- [ ] Background: `var(--bg)`

**Dev Notes**
- Cooling category data: `getCoolingCategories()` from store — unchanged
- Challenge progress logic: unchanged (still derives from store)
- `FitnessHistory` graph removed from this screen for now (complexity vs value tradeoff; can be re-added post-V2)
- Reference: HTML prototype screen 5

---

### S7-6 — Leaderboard Screen V2

**Story**  
As a user, I want to see my rank among peers in a clean, glanceable view that motivates without triggering competitive anxiety.

**Current State**  
`components/LeaderboardScreen.tsx` built in Sprint 6 with dark card styling, trophy emoji per entry, and glow effects.

**Acceptance Criteria**
- [ ] **Header**: "Leaderboard" (display 26px/700) + "This week · [N] readers" (label muted)
- [ ] **Your rank block** (below first divider):
  - Background: `var(--accent-light)`, border: 1px `rgba(29,106,255,0.2)`, border-radius 10px
  - "Your rank: #N" — 13px/700, `var(--accent)`
  - "[N] pts · Top N%" — 11px/400, `var(--accent)`
- [ ] **Rankings list**:
  - Section header: "TOP RANKINGS"
  - Each row: rank number (right-aligned, 13px/600, `var(--text-3)`) + name (flex-1, 14px/500, `var(--text-1)`) + pts (13px/600, `var(--text-2)`)
  - Rows separated by 1px `var(--border)` bottom border
  - Show top 5 entries
- [ ] **Gap indicator**: dashed `var(--border-strong)` top border + centered `· · ·` micro text
- [ ] **User's surrounding rows** (±2 from user): same row style
- [ ] **User's own row**: `var(--accent-light)` background, rounded 6px, name + rank + pts in `var(--accent)`
- [ ] **No** trophy emoji per entry
- [ ] **No** glow or highlight animation on load
- [ ] **No** dark card styling

**Dev Notes**
- Mock data array: update names/scores only if desired; structure unchanged
- Reference: HTML prototype screen 6

---

### S7-7 — Saved Screen V2 + You (Profile) Screen V2 + Nav Wiring

**Story**  
As a user, I want my saved articles list and profile/settings screen to match the V2 aesthetic, and I want the bottom navigation labels to reflect the new naming conventions.

**Current State**  
`components/SavedScreen.tsx` — dark card style, FOCUS label in nav. `components/SettingsScreen.tsx` — dark style, PROFILE label in nav.

**Acceptance Criteria**

**Saved Screen:**
- [ ] Header: "Saved" (display 26px/700) + "[N] items" (label muted)
- [ ] Cards: same `.content-card` pattern as Today feed (S7-3)
  - Category + date (top meta row)
  - Article title
  - Source + remove bookmark button (×) right-aligned in footer row
  - Remove button: `var(--text-3)` default, `var(--destructive)` on hover
- [ ] Empty state: "No saved articles yet. Bookmark an article to see it here." — centered, muted text
- [ ] Background: `var(--bg)`

**You (Profile/Settings) Screen:**
- [ ] File can remain `SettingsScreen.tsx` — screen title changes to "You"
- [ ] **Header**: "You" (display 26px/700) + "[name] · [expertise label] level" (label muted)
- [ ] **Interests section**:
  - Section header: "INTERESTS"
  - White card block showing comma-separated current interests
  - "Edit interests" — accent blue text link (12px/600) below the interests text
  - Tapping "Edit interests" navigates back to onboarding Step 1 (or opens an inline edit state — dev's choice)
- [ ] **Expertise Level section**:
  - Shows current expertise label (e.g., "Balanced depth — intermediate")
  - "Change level" — accent blue text link
- [ ] **Notifications section**:
  - Section header: "NOTIFICATIONS"
  - Toggle row: "Daily brief at 8:00 AM" with on/off toggle
  - Toggle row: "Weekly summary" with on/off toggle
  - Toggle component: 40px × 22px pill; on = `var(--success)` bg; off = `var(--border-strong)` bg; white thumb
- [ ] **App section**:
  - Toggle row: "Dark mode" (off by default — flips `dark` class on `<html>` element)
  - Text row: "Clear reading history" — `var(--destructive)` text, right chevron icon; no button styling
- [ ] **No** AI Fitness Score block in this screen (it belongs on Stats)
- [ ] **No** streak display in this screen
- [ ] Background: `var(--bg)`

**Navigation wiring (update `HomeScreen.tsx` bottom nav):**
- [ ] "BRIEF" label → **Today**
- [ ] "RANK" label → **Leaderboard**
- [ ] "FITNESS" label → **Stats**
- [ ] "FOCUS" label → **Saved**
- [ ] "PROFILE" label → **You**
- [ ] All label text: 10px/500 (slightly smaller than current)
- [ ] Nav bar background: `var(--surface)` (white), not dark

**Dev Notes**
- Reference: HTML prototype screens 7 & 8
- Dark mode toggle: simplest implementation — `document.documentElement.classList.toggle('dark')` + store a boolean in local state or Zustand
- "Clear reading history" — existing reset function in store, just rewire to new UI element

---

## Story Sequencing

```
S7-1 (Design Tokens)
  └── S7-2 (Onboarding)
  └── S7-3 (Home Feed)      ← can run parallel with S7-2 after S7-1 done
  └── S7-4 (Detail)         ← can run parallel with S7-2, S7-3
  └── S7-5 (Stats)          ← can run parallel
  └── S7-6 (Leaderboard)    ← can run parallel
  └── S7-7 (Saved + You + Nav) ← run last (nav wiring touches HomeScreen)
```

**Critical path**: S7-1 must be done before any screen work begins.  
**S7-7 last**: nav label changes touch `HomeScreen.tsx` — wait until S7-3 is merged to avoid conflicts.

---

## Definition of Done (Sprint Level)

- [ ] All 7 screens visually match the `ux-prototype-v2.html` reference
- [ ] No `glass-card`, `bg-slate-*`, `gradient-text`, `fitness-ring` classes remain in any component
- [ ] No colored left borders on content cards
- [ ] No `+N PTS` displays in the Today feed
- [ ] No ALL CAPS badge type labels in the Today feed
- [ ] Cooling category alert appears only on Stats screen, not in Today header
- [ ] Bottom nav shows: Today · Leaderboard · Stats · Saved · You
- [ ] All existing functionality (read tracking, bookmark, filter, fitness scoring) works identically
- [ ] App opens and navigates between all screens without errors
- [ ] Tested on mobile viewport (375px width minimum)

---

## What This Sprint Does NOT Change

| Item | Reason |
|------|--------|
| `lib/store.ts` | Zero store changes — Winston confirmed no data model impact |
| Zustand state shape | Unchanged |
| Read/bookmark/filter logic | Same behavior, new presentation |
| Fitness score calculation | Same algorithm, just displayed differently |
| Gamification data (streaks, achievements, challenges) | Still tracked; now surfaced only on Stats screen |
| Mock data arrays | Unchanged |
| `next.config.js`, `tsconfig.json`, `package.json` | Unchanged |
| API routes (if any) | Unchanged |

---

*Sprint 7 plan authored by Bob — Scrum Master, BMad Agent*  
*All stories reference approved UX Prototype V2 (Sally, April 4, 2026)*
