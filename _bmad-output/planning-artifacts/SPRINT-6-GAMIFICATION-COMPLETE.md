# Sprint 6 — Complete Gamification Loop
## AI Catch-Up App

**Sprint Goal**: Close out Phase 2 of the PRD — leaderboard, weekly challenges, skill decay alerts, and the fitness progress graph. After this sprint the product is feature-complete for the full demo scope.

**Status**: backlog  
**Created**: 2026-04-04  
**Owner**: Bob (Scrum Master)  
**PRD Coverage**: §4.2.2 Leaderboard, §4.2.2 Challenges, §4.2.3 Skill Decay, §4.2.3 Fitness Graph

---

## Stories

---

### S6-1 — Leaderboard Screen

**Story**  
As a user, I want to see how my AI Fitness Score compares to other users so I'm motivated to improve through competitive awareness.

**Current State**  
No leaderboard screen exists. PRD §4.2.2 requires a global leaderboard (top 100) with weekly/all-time views and anonymous display.

**Acceptance Criteria**
- [ ] New `components/LeaderboardScreen.tsx` created
- [ ] Two tabs: "This Week" and "All Time"
- [ ] Each shows a ranked list of 10 mock users with: rank number, avatar initial + color, display name (anonymized), fitness score, streak days
- [ ] Current user's row is highlighted (pinned at bottom of list if not in top 10)
- [ ] User's rank and percentile shown in a summary card at top ("You are #42 — top 15% this week")
- [ ] "Opt out" note at bottom ("Rankings are anonymous. Adjust in settings.")

**Dev Notes**  
- Generate 10 mock leaderboard entries as a static array inside the component
- Current user's row: pull from `userProfile.fitnessScore` and `currentStreak`
- Tab UI: reuse `nav-surface` / `nav-pill` / `nav-pill-active` pattern
- Avatar: colored circle with first letter of name (use a small color hash off the name)

---

### S6-2 — Weekly Challenges Panel

**Story**  
As a user, I want to see active weekly challenges on my fitness screen so I have concrete short-term goals that drive daily engagement.

**Current State**  
`components/FitnessScreen.tsx` exists but has no challenges section.

**Acceptance Criteria**
- [ ] Challenges panel added to `FitnessScreen.tsx` below the achievements section
- [ ] Shows 3 weekly challenges with: challenge name, description, bonus points, progress bar, and status (active/completed)
- [ ] Challenge data is static (reset weekly concept communicated, not actually dynamic):
  1. "The Generalist" — Read content from 4 different categories this week (+50 pts)
  2. "Deep Diver" — Read 5 articles in your primary interest category (+30 pts)
  3. "Video Learner" — Watch 2 YouTube videos (+25 pts)
- [ ] Progress for each challenge derived from live store data (e.g., `categoriesEngaged.length >= 4` for Generalist)
- [ ] Completed challenges show a green ✓ and greyed-out style

**Dev Notes**  
- Progress: calculate directly from `useAppStore()` — `categoriesEngaged`, `totalArticlesRead`, video watch count
- Visual: `glass-card` with a thin progress bar using Tailwind `bg-white/20` → `bg-emerald-400` fill
- Completed state: add ✓ badge next to challenge name, mark card with `opacity-60`

---

### S6-3 — Skill Decay Alerts

**Story**  
As a user, I want to be alerted when a category I care about hasn't been engaged recently so I stay balanced and don't let key skills "cool off."

**Current State**  
No decay tracking or alerts exist. PRD §4.2.3 lists "Skill Decay Warnings" as a core psychological hook.

**Acceptance Criteria**
- [ ] `UserProfile` adds `categoryLastEngaged: Record<string, string>` (map of categoryId → ISO date string), updated whenever `markArticleRead` / `markVideoWatched` is called
- [ ] `getCoolingCategories()` selector: returns categories where `selectedInterests.includes(cat)` and last engaged > 7 days ago (or never)
- [ ] **HomeScreen alert banner**: if any cooling categories exist, thin amber banner below the header: "Your {category} coverage is cooling — tap to catch up" (links to that category tab)
- [ ] **FitnessScreen**: each category interest shows a "🧊 Cooling" pill badge if not engaged in 7+ days
- [ ] Cooling state: derived from `categoryLastEngaged` relative to today's date

**Dev Notes**  
- `categoryLastEngaged` default: `{}` (empty means never)
- Date comparison: `Date.now() - new Date(lastDate).getTime() > 7 * 24 * 60 * 60 * 1000`
- HomeScreen banner: only show first cooling category to avoid noise; dismissable with an `×`
- FitnessScreen: add a "Category Coverage" card listing user's selected interests with last-engaged date + cooling badge

---

### S6-4 — Weekly Fitness Graph in Fitness Screen

**Story**  
As a user, I want to see a graph of my fitness score over the past 7 days so I can track progress trends and identify patterns.

**Current State**  
`FitnessScreen.tsx` shows the score ring and achievements but no historical trend data.

**Acceptance Criteria**
- [ ] `UserProfile` adds `fitnessHistory: { date: string; score: number }[]` — array of last 7 daily scores
- [ ] `fitnessHistory` updated each time `updateFitnessScore()` runs (append today's score, keep last 7)
- [ ] `defaultProfile.fitnessHistory` seeded with 7 days of realistic mock values (e.g., `[62, 65, 68, 71, 73, 74, 75]`)
- [ ] FitnessScreen shows a simple SVG bar chart: 7 bars (Mon–Sun), bars filled `bg-white/60`, today's bar highlighted white
- [ ] Y-axis range: 0–100; bars scale proportionally
- [ ] Chart title: "This Week" with a trend arrow (↑ if today > 3 days ago, → otherwise)

**Dev Notes**  
- No charting library — draw bars as `<div>` elements with `height` set as inline style (`${score}%`)
- Bar layout: `flex items-end gap-1` with `w-full` parent capped at `max-w-xs`
- Label each bar with short day name (Mon, Tue…) below, score number above
- Chart lives in a `glass-card` between the fitness ring and achievements

---

### S6-5 — Nav: Add Leaderboard Tab + Wire All Screens

**Story**  
As a user, I want to navigate to the leaderboard from the main nav bar so it's discoverable as a first-class feature.

**Current State**  
`app/page.tsx` nav has: Onboard, Home, Saved, Fitness, Settings. No leaderboard route.

**Acceptance Criteria**
- [ ] `app/page.tsx` imports `LeaderboardScreen`
- [ ] Nav gains a Trophy icon (`Trophy` from lucide-react) between Saved and Fitness
- [ ] `currentScreen` union type extends to include `'leaderboard'`
- [ ] `renderScreen()` handles `'leaderboard'` case → `<LeaderboardScreen onBack={() => handleScreenChange('home')} />`
- [ ] `LeaderboardScreen` accepts `onBack` prop and shows back nav via the standard top-nav pill (active when `currentScreen === 'leaderboard'`)
- [ ] Build passes with no TypeScript errors

**Dev Notes**  
- Nav label: "Rank" (short enough for mobile)
- Keep nav pill count ≤ 6 to avoid overflow on small screens
- `LeaderboardScreen` should NOT have its own back button — rely solely on nav tab
