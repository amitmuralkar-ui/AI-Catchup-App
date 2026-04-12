# UX Prototype — Minimalist Redesign V2
## AI Catch-Up: Personalized AI Intelligence Briefings

**Designer**: Sally  
**Date**: April 4, 2026  
**Version**: 2.0 — Minimalist Prototype  
**Status**: Prototype / Not implemented — separate from current app

---

## Design Rationale

> *The user opens the app because they're anxious. Our job is to immediately dissolve that anxiety — not add to it with competing visual elements, gamification badges, and information density. The design should feel like a trusted morning newspaper, not a gaming dashboard.*

The current app is doing too much at once. Every screen competes with itself: dark backgrounds, colored left-border cards, ALL CAPS badges, point counters, gradient onboarding cards, and stacked chrome. The visual language contradicts the emotional promise — "Stay Ahead. Don't Fall Behind." — which should feel calm, authoritative, and effortless.

This prototype proposes the opposite: **editorial minimalism**. Let the content breathe. Let white space communicate confidence. Use a single accent color. Remove decoration that doesn't carry meaning.

---

## Design Principles (V2)

| Principle | V1 (Current) | V2 (This Prototype) |
|-----------|-------------|---------------------|
| Color | Dark slate + multiple accents | Light neutral + one ink accent |
| Information density | High — everything visible at once | Progressive disclosure |
| Gamification | Always visible (points, badges, streaks) | Surfaced only when earned / on Fitness screen |
| Typography | Large headings + many small labels | Single clear hierarchy, generous line-height |
| Cards | Colored borders, badge labels, ALL CAPS | Clean title, source, time — nothing more |
| Navigation labels | BRIEF / RANK / FITNESS / FOCUS / PROFILE | Today / Leaderboard / Stats / Saved / You |

---

## Design Tokens

### Color Palette — "Ink on Paper"

```
Background:     #FAFAF9   (warm off-white — feels like paper, not screen)
Surface:        #FFFFFF   (cards, modals)
Border:         #E8E5E0   (subtle, warm gray)
Border-strong:  #C8C4BE   (selected states, dividers)

Text-primary:   #1A1917   (near-black ink — high contrast)
Text-secondary: #6B6762   (muted labels, metadata)
Text-tertiary:  #A09C98   (timestamps, hints)

Accent:         #1D6AFF   (single blue — CTAs, active states, links)
Accent-light:   #EEF3FF   (accent tint for backgrounds)
Accent-dark:    #1452CC   (pressed/hover states)

Success:        #16A34A   (only used for streak complete, read checkmarks)
Warning:        #D97706   (only used for cooling category alert)
Destructive:    #DC2626   (only used for error states)
```

**What's gone:** Teal fitness ring, amber warnings in the feed, cyan/pink/red card accents, gradient backgrounds, the `glass-card` dark-on-dark pattern.

### Typography — "Inter, Unapologetically Simple"

```
Font:           Inter (existing)
Base size:      16px
Line-height:    1.6 (body), 1.25 (headings)

Scale:
  display:      28px / 700 weight     (screen titles)
  title:        20px / 600 weight     (card titles)
  body:         16px / 400 weight     (summaries, descriptions)
  label:        13px / 500 weight     (metadata, nav labels)
  micro:        11px / 400 weight     (timestamps, sources — use sparingly)
```

### Spacing

```
Base unit: 8px

xs:   4px   (icon gaps, tight pairs)
sm:   8px   (internal card padding row gaps)
md:   16px  (card padding, section margins)
lg:   24px  (between cards, section headers)
xl:   40px  (screen top padding, major breaks)
2xl:  64px  (bottom nav clearance)
```

### Elevation

No shadows. Borders do the work. A border is honest; a shadow is decoration.

```
Level 0 (background):  #FAFAF9
Level 1 (card):        #FFFFFF + 1px border #E8E5E0
Level 2 (selected):    #FFFFFF + 1.5px border #1D6AFF
Level 3 (modal):       #FFFFFF + 1px border + overlay backdrop
```

---

## Screen-by-Screen Prototype

---

### Screen 1: Onboarding

**Goal:** Get the user from zero to personalized in under 60 seconds. No anxiety. No cognitive overload.

**Philosophy shift:** Instead of showing all 6 interest cards at once (current), show one question at a time in a wizard. Each step is a single focused decision.

```
┌─────────────────────────────────────┐
│                                     │  ← background: #FAFAF9
│                                     │
│  ●──○──○                            │  ← step indicator (3 dots, minimal)
│                                     │
│  What kind of AI coverage           │
│  matters to you?                    │  ← display font, left-aligned
│                                     │
│  Select all that apply.             │  ← body text, muted
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  Core AI & Models        │   │  ← checkbox left, label right
│  └─────────────────────────────┘   │  ← card: white, 1px border
│  ┌─────────────────────────────┐   │
│  │ ○  Industry Applications   │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ ○  Business & Productivity │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ ○  Creative & Media        │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ ○  Research & Science      │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ ○  Ethics & Policy         │   │
│  └─────────────────────────────┘   │
│                                     │
│  [         Continue         ]       │  ← accent blue button, full width
│                                     │
└─────────────────────────────────────┘
```

**Selected state for an interest card:**
```
┌─────────────────────────────┐
│ ●  Core AI & Models        │   ← filled circle (accent blue), border turns accent
└─────────────────────────────┘
   1.5px border: #1D6AFF, bg: #EEF3FF tint
```

**Step 2 — Expertise:**
```
  ●──●──○

  How deep do you want to go?

  ┌─────────────────────────────┐
  │ ○  Give me the highlights  │  ← Beginner
  └─────────────────────────────┘
  ┌─────────────────────────────┐
  │ ○  Balanced depth          │  ← Intermediate
  └─────────────────────────────┘
  ┌─────────────────────────────┐
  │ ○  Full technical detail   │  ← Expert
  └─────────────────────────────┘
```

**Step 3 — Name (new, quick):**
```
  ●──●──●

  What should we call you?

  ┌─────────────────────────────┐
  │  Amitm                     │  ← simple text input, auto-focus
  └─────────────────────────────┘

  [     Start my briefing      ]   ← CTA changes copy to feel earned
```

**What's removed:** Emoji icons, gradient card backgrounds, the scale-105 hover effect, the `glass-card` style, the step "1 of 2" text label (replaced by dots).

---

### Screen 2: Home — Daily Briefing

**Goal:** The user arrives, sees what's new today, reads their brief. That's it.

```
┌─────────────────────────────────────┐
│                                     │
│  Good morning, Amitm.               │  ← display font, personalized
│  April 4 · 8 items today            │  ← secondary text, muted
│                                     │
│  ──────────────────────────────── │  ← 1px divider
│                                     │
│  [All] [Core AI] [Industry]         │  ← category filter pills
│  [Business] [Research] [Ethics]     │    scrollable, minimal style
│                                     │
│  ──────────────────────────────── │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Core AI · 4 min read       │   │  ← category + time, micro text muted
│  │                             │   │
│  │  GPT-5 Released with        │   │  ← title: 20px, 600 weight
│  │  Extended Context Window    │   │
│  │                             │   │
│  │  A new model from OpenAI... │   │  ← 2-line summary, body text
│  │                             │   │
│  │  Hacker News    ✓ Read      │   │  ← source left, read state right
│  └─────────────────────────────┘   │  ← card: white, 1px #E8E5E0 border
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Research · 6 min read      │   │
│  │                             │   │
│  │  Stanford Introduces a New  │   │
│  │  Benchmark for Reasoning    │   │
│  │                             │   │
│  │  Researchers at Stanford... │   │
│  │                             │   │
│  │  ArXiv                      │   │
│  └─────────────────────────────┘   │
│                                     │
│  (more cards...)                    │
│                                     │
│  ──────────────────────────────── │
│  Today · Leaderboard · Stats        │  ← bottom nav, 3 primary tabs
│              Saved · You            │    label: 13px, icon + label
└─────────────────────────────────────┘
```

**Read card state:**
```
┌─────────────────────────────┐
│  Core AI · 4 min read       │   ← all text shifts to text-tertiary
│                             │
│  GPT-5 Released with...     │   ← title dims to #6B6762
│                             │
│  ...                        │
│                             │
│  Hacker News    ✓           │   ← checkmark in success green
└─────────────────────────────┘
   opacity: 0.65, no other change
```

**What's removed:**
- `+{N} PTS` labels on every card
- ALL CAPS badge type (MAJOR RELEASE, TUTORIAL, RESEARCH, etc.)
- Colored left borders (accent-cyan, accent-pink, accent-red, accent-amber)
- The `glass-card` dark style entirely
- The progress bar from the header
- Sticky header with scrollable chip row

**Category pills (filter):**
```
Default: 13px label, 6px 12px padding, #E8E5E0 border, #FAFAF9 background
Active:  13px label, #1D6AFF border, #EEF3FF background, text #1D6AFF
```

**Bottom navigation:**
```
Icons: 20px, Lucide (unchanged)
Labels: 11px, 500 weight
Active: accent blue icon + label
Inactive: #A09C98
No background behind nav — just a 1px top border
```

---

### Screen 3: Article Detail

**Goal:** Reading comfort. The content is the hero.

```
┌─────────────────────────────────────┐
│                                     │
│  ←   Core AI                        │  ← back arrow + breadcrumb category
│                                     │
│  ──────────────────────────────── │
│                                     │
│  GPT-5 Released with Extended       │  ← 24px title, generous line-height
│  Context Window and Improved        │
│  Reasoning                          │
│                                     │
│  Hacker News · Apr 4 · 4 min read   │  ← metadata, muted micro text
│                                     │
│  ──────────────────────────────── │
│                                     │
│  OpenAI has released GPT-5 with     │  ← body text 16px, 1.7 line-height
│  a dramatically expanded context    │  ← no visual chrome, pure reading
│  window of 256K tokens...           │
│                                     │
│  [Key Takeaways]                    │  ← collapsible section header
│  • Context: 256K tokens             │
│  • Speed: 2x faster than GPT-4      │
│  • Pricing: similar to GPT-4 Turbo  │
│                                     │
│  [Read Full Article ↗]              │  ← accent blue text link, not button
│                                     │
│  ──────────────────────────────── │
│                                     │
│  [  Bookmark  ]  [  Share  ]        │  ← ghost buttons, no fill
│                                     │
└─────────────────────────────────────┘
```

**What's removed:**
- The "Difficulty" badge
- The "+N PTS earned" toast that fires on read
- The category color accent bar at top
- The AI Fitness Score update animation
- The "Related Articles" carousel (too dense for MVP)

---

### Screen 4: Fitness / Stats

**Goal:** A calm weekly review, not a gaming dashboard.

**Philosophy shift:** The Fitness score is real and meaningful — but it doesn't need to perform. Move it from an always-visible header element to a dedicated screen that shows real progress clearly.

```
┌─────────────────────────────────────┐
│                                     │
│  Your AI Fitness                    │  ← display, left-aligned
│  Week of April 1–7                  │  ← secondary, muted
│                                     │
│  ──────────────────────────────── │
│                                     │
│      724                            │  ← large number, centered, 48px 700
│    Fitness Score                    │  ← label below, micro muted
│                                     │
│  ↑ 12 pts from last week            │  ← trend, success green if up
│                                     │
│  ──────────────────────────────── │
│                                     │
│  This Week                          │  ← section header, label weight
│                                     │
│  Articles read       12 / 14        │  ← key metric rows
│  Videos watched       2 / 2        │
│  Streak               5 days        │
│                                     │
│  ──────────────────────────────── │
│                                     │
│  Coverage by Topic                  │  ← section header
│                                     │
│  Core AI        ████████░░  78%     │  ← simple bar, accent fill
│  Research       ██████░░░░  60%     │
│  Business       ████░░░░░░  40%     │
│  Industry       ██░░░░░░░░  22%     │  ← cooling: label in warning amber
│                                     │
│  Industry is cooling — tap to       │  ← inline nudge, not a banner
│  catch up.                          │
│                                     │
│  ──────────────────────────────── │
│                                     │
│  Challenges                         │  ← section header
│                                     │
│  The Generalist    ███░  3 / 4      │  ← challenge row: title + bar + count
│  Deep Diver        █████ 5 / 5  ✓  │  ← completed: success green checkmark
│  Video Learner     ██░░  1 / 2      │
│                                     │
└─────────────────────────────────────┘
```

**What's removed:**
- The glowing teal `fitness-ring` ring animation
- The gradient background (`from-slate-900 via-slate-800`)
- Trophy-icon achievements that fire on load
- "BONUS 50 PTS" labels on challenges (they're there if you look in the detail, not screaming at you)

**Coverage bars:**
```
Height: 6px
Background: #E8E5E0
Fill: #1D6AFF (accent)
Cooling fill: #D97706 (warning amber)
Border-radius: 3px
```

---

### Screen 5: Leaderboard

**Goal:** Social motivation, glanceable ranking, not a competitive anxiety trigger.

```
┌─────────────────────────────────────┐
│                                     │
│  Leaderboard                        │  ← display
│  This week · 847 readers            │  ← secondary muted
│                                     │
│  ──────────────────────────────── │
│                                     │
│  Your rank: #14                     │  ← user's rank, prominent
│  724 pts · Top 2%                   │  ← pts and percentile, secondary
│                                     │
│  ──────────────────────────────── │
│                                     │
│  1   Alex K.          1,204 pts     │  ← rank · name · score
│  2   Sam T.           1,180 pts     │
│  3   Priya M.         1,156 pts     │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ │  ← dashed separator (gap to user)
│  14  You              724 pts  ←    │  ← user row, accent blue border-left
│  15  James R.         718 pts       │
│  16  Nadia S.         701 pts       │
│                                     │
└─────────────────────────────────────┘
```

**What's removed:**
- Trophy emoji next to every entry
- Point badges with glow effects
- Animated rank-up state on load
- The heavy dark card styling

---

### Screen 6: Saved / Focus

**Goal:** A clean reading list. Saved articles you want to return to.

```
┌─────────────────────────────────────┐
│                                     │
│  Saved                              │  ← display (renamed from FOCUS)
│  4 items                            │  ← secondary muted
│                                     │
│  ──────────────────────────────── │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Core AI · Apr 3            │   │
│  │                             │   │
│  │  GPT-5 Released with        │   │
│  │  Extended Context Window    │   │
│  │                             │   │
│  │  Hacker News           [×]  │   │  ← remove bookmark icon, right
│  └─────────────────────────────┘   │
│                                     │
│  (more saved items)                 │
│                                     │
└─────────────────────────────────────┘
```

Same card pattern as Home, same visual weight. No special treatment.

---

### Screen 7: Settings / Profile (renamed "You")

**Goal:** Transparent, not gamified. Show what drives their experience.

```
┌─────────────────────────────────────┐
│                                     │
│  You                                │  ← display (renamed from PROFILE)
│  Amitm · Expert level               │  ← name + expertise secondary
│                                     │
│  ──────────────────────────────── │
│                                     │
│  Interests                          │  ← section header
│  Core AI, Research, Business        │  ← comma-separated current interests
│  [Edit]                             │  ← inline accent link
│                                     │
│  ──────────────────────────────── │
│                                     │
│  Expertise Level                    │
│  Expert — full technical detail     │
│  [Change]                           │
│                                     │
│  ──────────────────────────────── │
│                                     │
│  Notifications                      │
│  Daily brief at 8:00 AM     [on ●] │  ← simple toggle
│                                     │
│  ──────────────────────────────── │
│                                     │
│  App                                │
│  Dark mode                 [off ○] │
│  Clear reading history              │  ← destructive, text only (no button)
│                                     │
└─────────────────────────────────────┘
```

**What's removed:**
- The "AI Fitness Score" stat block in the profile header
- Avatar/avatar upload (not in scope)
- Streak display in profile (it belongs on Fitness screen only)

---

## Interaction Patterns

### Reading a card
- Tap → navigates immediately (no delay)
- Card dims to 65% opacity in-place (no animation, just state)
- Checkmark appears in `success` green at metadata row
- No toast, no points popup, no animation

### Bookmarking
- Bookmark icon on detail screen → immediate fill, no toast
- Accessible: aria-label="Save article", aria-pressed toggle

### Category filter
- Tap pill → filter applies instantly (no loading spinner)
- Scroll position resets to top on category change

### Cooling nudge (inline, not a banner)
- Appears only on Fitness screen, below the coverage bars
- Single sentence: "Industry is cooling — tap to catch up."
- Tap → navigates to Home filtered to Industry
- Never shown in the Home header

### Onboarding step transitions
- Simple cross-fade (150ms), no slide/scale
- Back button on steps 2 and 3
- Progress dots update immediately on advance

---

## Navigation Structure

```
Bottom Tab Bar (5 items)
├── Today        (Home — Daily Briefing feed)
├── Leaderboard  (Rankings)
├── Stats        (Fitness / Coverage / Challenges)
├── Saved        (Bookmarked articles)
└── You          (Profile / Settings)
```

**Tab labels changed:**
- BRIEF → Today (clearer, human)
- RANK → Leaderboard (explicit)
- FITNESS → Stats (broader, less gamified)
- FOCUS → Saved (obvious)
- PROFILE → You (conversational)

---

## What This Prototype Intentionally Does NOT Have

These are not oversights — they're deliberate removals for the minimalist version:

| Removed Element | Reason |
|----------------|--------|
| Points (`+N PTS`) on feed cards | Creates anxiety, not engagement |
| ALL CAPS badge labels (MAJOR RELEASE, TUTORIAL) | Category + time already signals type |
| Colored left borders on cards | Visual noise, not information |
| Fitness score in app header | Belongs on Stats screen, not everywhere |
| Gradient backgrounds | Decorative, not meaningful |
| `glass-card` dark-on-dark treatment | Reduces legibility |
| Streak animation on load | Interrupts user's reading intent |
| "Cooling" banner in Home header | Disruptive; moved to Stats screen |
| Scale-on-hover card transforms | Unnecessary |
| Emoji in interest/expertise labels | Adds noise, inconsistent voice |

---

## File Location & Next Steps

This prototype lives at:
`_bmad-output/planning-artifacts/UX-PROTOTYPE-MINIMALIST-V2.md`

**To move forward:**
1. Review this prototype with the team — does the editorial direction feel right?
2. Decide whether to do a full migration or run V1 and V2 as an A/B test
3. If approved, Sally can create a detailed component spec and updated design token file
4. Architect/Dev can implement as a parallel Next.js route (`/v2`) for comparison

---

*Prototype authored by Sally — UX Designer, BMad Agent*  
*This document is a planning artifact and does not modify the existing application.*
