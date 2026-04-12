---
story_key: s7-2-onboarding-screen-v2
sprint: 7
status: review
created: 2026-04-04
---

# S7-2 — Onboarding Screen V2 (3-Step Wizard)

**Story**
As a new user, I want a calm, focused onboarding experience that gets me to my personalized brief in under 2 minutes, without being overwhelmed by too many choices at once.

## Acceptance Criteria

- [x] Onboarding redesigned as a 3-step wizard: Interests → Expertise → Name
- [x] Step indicator: 3 dots, active = wider accent pill, inactive = small circle
- [x] Step 1: Checkbox list, no emoji, clean option cards, Continue disabled until ≥1 selected
- [x] Step 2: Single-select radio cards, 3 expertise options mapped to existing enum values
- [x] Step 3: Name text input, auto-focused, CTA = "Start my briefing"
- [x] Back button on Steps 2 and 3
- [x] Opacity fade transition between steps (150ms)
- [x] No emoji anywhere, no gradient card backgrounds
- [x] Background var(--bg), cards white surface

## Tasks/Subtasks

- [x] Task 1: Create story file and update sprint status
- [x] Task 2: Rewrite `components/OnboardingScreen.tsx` as 3-step wizard
  - [x] Step type extended to 'interests' | 'expertise' | 'name'
  - [x] Name stored to localStorage('userName') on Step 3 complete
  - [x] Step dots indicator component
  - [x] Step 1 interests — checkbox option cards, no emoji
  - [x] Step 2 expertise — radio option cards
  - [x] Step 3 name — text input, auto-focus
  - [x] Back navigation for steps 2 and 3
  - [x] Fade transition via CSS opacity
- [x] Task 3: Validate with `next build`

## Dev Notes

- No `name` field in UserProfile store — persist to localStorage('userName') from component
- Keep `updateProfile()` and `completeOnboarding()` calls unchanged
- Notification preference step removed — lives in You screen (S7-7)
- Sprint rule: no store changes

## Dev Agent Record

### Implementation Plan
1. Rewrite OnboardingScreen.tsx: 3-step wizard with localStorage for name
2. Validate with next build

### Completion Notes
- ✅ 3-step wizard: interests → expertise → name; step type union extended
- ✅ Step dots: active = 18px wide accent pill, inactive = 6px circle (border-strong)
- ✅ 150ms opacity fade between steps via `transitionTo()` helper
- ✅ Interests: 6 checkbox cards, no emoji, label + micro description, accent selected state
- ✅ Expertise: 3 radio cards mapping to existing 'beginner'|'intermediate'|'expert' enum values
- ✅ Name: text input, auto-focus on mount, Enter key submits, localStorage('userName') persisted
- ✅ Back button: shown on steps 2 and 3 only
- ✅ continueDisabled: interests requires ≥1 selection; name requires non-empty trimmed value
- ✅ All `updateProfile()` and `completeOnboarding()` store calls unchanged
- ✅ `next build` passes clean (3.3s, TypeScript clean)

## File List

- `ai-catchup-app/components/OnboardingScreen.tsx`

## Change Log

- 2026-04-04: S7-2 complete — OnboardingScreen fully rewritten as 3-step V2 wizard. Removed emoji, gradients, scale animations. Added step dots, checkbox/radio option cards, name step with localStorage persistence.
