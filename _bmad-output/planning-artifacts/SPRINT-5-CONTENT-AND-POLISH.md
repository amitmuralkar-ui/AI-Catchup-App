# Sprint 5 — Content & Article Polish
## AI Catch-Up App

**Sprint Goal**: Fill content gaps, complete the onboarding spec, make settings functional, and add PWA installability. After this sprint the app is functionally complete for all Phase 1 PRD requirements.

**Status**: backlog  
**Created**: 2026-04-04  
**Owner**: Bob (Scrum Master)  
**PRD Coverage**: §4.1.1, §4.1.4, §4.1.6, §5

---

## Stories

---

### S5-1 — Expand Mock Data to 20+ Items Across All 6 Categories

**Story**  
As a user, I want to see a rich, realistic feed covering all six content categories so the app feels content-complete and every category tab has content.

**Current State**  
`lib/store.ts` `mockArticles` has 5 items and `mockVideos` has 3 items; categories `creative_media` and `ethics_policy` have zero mock content.

**Acceptance Criteria**
- [ ] At least 20 total content items (articles + videos combined)
- [ ] All 6 categories (`core_ai_technologies`, `industry_applications`, `business_productivity`, `creative_media`, `research_science`, `ethics_policy`) have ≥ 2 items each
- [ ] Variety of sources: ArXiv, HN, TechCrunch, Nature, GitHub, Medium, OpenAI Blog, YouTube
- [ ] Video items include proper thumbnail URLs and realistic metadata
- [ ] Items spread across recency labels: "1 hr ago" through "2 days ago"
- [ ] Some items pre-marked `read: true` or `saved: true` to populate History/Saved screens out of the box

**Dev Notes**  
- Edit `lib/store.ts` `mockArticles` and `mockVideos` arrays only
- Keep consistent with existing `ArticleContent` and `VideoContent` typed interfaces
- Use real-looking (but fictional) titles based on April 2026 AI landscape

---

### S5-2 — Article/Video Detail Screen: Read Time, Source Link, Share

**Story**  
As a user reading an article, I want to see an estimated read time, a link to the original source, and a share option so I can gauge commitment and share discoveries.

**Current State**  
`components/DetailScreen.tsx` shows title, summary, video player (for videos), and a back button. No read time, no source URL, no share.

**Acceptance Criteria**
- [ ] Article detail shows estimated read time (derived from summary word count: `Math.ceil(words / 200)` minutes)
- [ ] "Read Original →" button opens source URL in a new tab (use `item.source` as label; link to `#` for mock data — or a plausible URL)
- [ ] Share button copies a formatted text snippet to clipboard ("📰 {title} via AI Catch-Up — {source}") with a brief "Copied!" toast
- [ ] Video detail: same source link + share button pattern below the player
- [ ] Share adds +5 engagement points to fitness score (call `recordArticleEngagement(id, 'share')`)

**Dev Notes**  
- Read time badge: small pill near the source badge at top of detail card
- Share: use `navigator.clipboard.writeText()` — no external library needed
- Toast: simple `useState` + `useEffect` timeout, 2s duration
- Keep layout consistent with existing glass-card style

---

### S5-3 — Expertise Level in Onboarding + Settings + Store

**Story**  
As a new user, I want to declare my expertise level (Beginner/Intermediate/Expert) during onboarding so the app can tailor summary depth to my level.

**Current State**  
`UserProfile` in `lib/store.ts` has no `expertiseLevel` field. `components/OnboardingScreen.tsx` has no expertise step. `components/SettingsScreen.tsx` has no expertise setting.

**Acceptance Criteria**
- [ ] `UserProfile` interface adds `expertiseLevel: 'beginner' | 'intermediate' | 'expert'`, default `'intermediate'`
- [ ] Onboarding gains a new step between interests and the Continue button: "Your Expertise Level" with 3 option cards (Beginner, Intermediate, Expert) with short descriptions
- [ ] Selected level stored via `updateProfile({ expertiseLevel })`
- [ ] Settings screen gains "Expertise Level" section with the same 3 options, wired to the store
- [ ] On HomeScreen, article summary length can reflect level: Expert → full summary, Beginner → first sentence only (visual truncation, not data change)

**Dev Notes**  
- Expertise cards: use a `selected` ring style similar to interest pills in onboarding
- Descriptions: Beginner = "New to AI", Intermediate = "Building knowledge", Expert = "Deep technical focus"
- HomeScreen: wrap summary `<p>` with `line-clamp-2` for Beginner, `line-clamp-3` for Intermediate, `line-clamp-none` for Expert

---

### S5-4 — Export Brief + Reset Progress in Settings

**Story**  
As a user, I want to export my saved items as a text brief and reset my progress so I have control over my data.

**Current State**  
Both buttons exist in `components/SettingsScreen.tsx` but have no `onClick` handlers.

**Acceptance Criteria**
- [ ] **Export My Brief**: generates a `.txt` download containing all saved items (title, source, summary, time) formatted as a readable brief; filename `ai-catchup-brief-{date}.txt`
- [ ] **Reset Progress**: shows a confirmation dialog ("This will clear all saved data and progress. Are you sure?"), then calls a new store action `resetProgress()` that resets `contentItems` to default (clears `read`/`saved` flags), resets `userProfile` fitness metrics to zero, and navigates to `onboarding`
- [ ] `resetProgress()` action added to store and `AppState` interface

**Dev Notes**  
- Export: create a `Blob`, use `URL.createObjectURL` + a temp `<a>` click to trigger download — no library needed
- Reset confirmation: use a simple `window.confirm()` dialog (no modal component needed)
- After reset navigate to `'onboarding'` via `setCurrentScreen`

---

### S5-5 — PWA: Manifest + Service Worker

**Story**  
As a mobile user, I want to install AI Catch-Up on my home screen so I can access it like a native app.

**Current State**  
No `manifest.json`, no service worker, no PWA meta tags in the `<head>`.

**Acceptance Criteria**
- [ ] `public/manifest.json` created with: `name`, `short_name`, `start_url`, `display: standalone`, `background_color`, `theme_color`, `icons` (192×192 and 512×512 placeholder SVG icons in `public/icons/`)
- [ ] `app/layout.tsx` `<head>` includes `<link rel="manifest">` and `<meta name="theme-color">`
- [ ] `public/sw.js` service worker registers and caches the app shell (cache-first for static assets)
- [ ] `app/layout.tsx` registers the service worker via an inline `<script>` tag
- [ ] On mobile Chrome the browser "Add to Home Screen" install prompt is triggered

**Dev Notes**  
- Use a simple `CACHE_FIRST` strategy for `/` and static assets only — no complex caching needed
- Icons: generate minimal SVG circle with "AI" text — no design tool required
- Manifest `theme_color` should match the app's teal gradient (`#0f766e`)
