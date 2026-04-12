# UX Design System & Specifications
## AI Catch-Up: Personalized AI Intelligence Briefings

**Designer**: Sally  
**Date**: April 3, 2026  
**Version**: 1.1 - Updated Categorization Framework  
**Scope**: User flows, wireframes, component library, design tokens

---

## Part 1: Design Philosophy & Principles

### Core Principles

1. **Clarity Over Cleverness**
   - Information hierarchy is clear (what matters most, first)
   - Jargon is minimized; technical terms explained
   - Status and next steps are always visible

2. **Reduce Anxiety, Build Confidence**
   - No shame-based language or dark patterns
   - Show progress without guilt (streaks have "freeze" mechanic)
   - Celebrate learning at any pace

3. **Mobile-First, Not Mobile-Bolted-On**
   - Designed for 1-handed use on phone
   - Touch targets minimum 44x44px
   - Gestures feel natural, not cramped

4. **Performance is Experience**
   - Instant feedback (animations < 200ms)
   - Content loads progressively (skeleton screens)
   - Offline mode works (cached briefs available)

5. **Accessibility is Expected**
   - WCAG 2.1 AA compliance minimum
   - Color contrast 4.5:1 for text
   - Keyboard navigation full support
   - Screen reader tested

---

## Part 2: Design Tokens & Component Library

### Color Palette

**Primary**:
- `primary-50`: #F0F4FF (light background)
- `primary-100`: #E0E9FF
- `primary-500`: #5B7EFF (core brand blue)
- `primary-600`: #4C68E6
- `primary-700`: #3D52CC
- `primary-900`: #1F2E7A (dark backgrounds)

**Success** (for achievements, positive feedback):
- `success-50`: #F0FDF4
- `success-500`: #22C55E (vibrant green)
- `success-700`: #15803D

**Warning** (for streak at risk):
- `warning-50`: #FFFBEB
- `warning-500`: #FBBF24 (amber)
- `warning-700`: #B45309

**Error** (for issues):
- `error-500`: #EF4444 (red)
- `error-700`: #991B1B

**Neutral**:
- `gray-50`: #F9FAFB (background)
- `gray-100`: #F3F4F6
- `gray-400`: #9CA3AF (secondary text)
- `gray-600`: #4B5563 (primary text)
- `gray-900`: #111827 (dark text)

**Dark Mode Variants**: All colors inverted with adjusted opacity

### Typography

**Font Family**: Inter (sans-serif), 500+ weights  
**Line Height**: 1.5 for body, 1.2 for headings

**Scales**:
- `h1`: 32px / 40px (bold, page title)
- `h2`: 24px / 32px (section title)
- `h3`: 18px / 28px (subsection)
- `body-lg`: 16px / 24px (primary body text)
- `body-md`: 14px / 20px (secondary text)
- `body-sm`: 12px / 16px (helper text, captions)
- `mono`: 13px / 20px (code snippets, uptime metrics)

### Spacing

8px base unit (consistent with Material Design):
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px

### Component Library

#### Button
```
Variants: Primary (filled), Secondary (outline), Ghost (text-only)
Sizes: sm (28px), md (36px), lg (44px)
States: Default, Hover, Active, Disabled, Loading
Example: <Button variant="primary" size="md">Read Now</Button>
```

#### Card
```
Container for content chunks
Padding: md/lg
Border: 1px solid gray-200 (light mode) / gray-700 (dark)
Shadow: subtle on light mode
Corner radius: 8px
```

#### Badge
```
Used for: Category labels (🤖 Core AI, 🏥 Industry, 💼 Business, 🎨 Creative, 🔬 Research, ⚖️ Ethics)
Variants: Solid (colored), Outline (border)
Sizes: sm, md
Example: <Badge variant="solid" color="primary">🤖 Core AI</Badge>
```

#### Progress Ring
```
Used for: AI Fitness Score circular progress
Size: 120px diameter (detail view), 48px (list view)
Color: success-500 (good), warning-500 (at risk)
Animated on achievement unlock
```

#### Streak Counter
```
Display: Flame icon + number
Styling: Large, bold
Freeze mechanic: Lock icon when frozen
Color: success-500 (active), gray-400 (at risk)
```

---

## Part 3: User Flows

### Flow 1: Signup → Category Preference → First Brief

```
START (New User)
  ↓
[Signup Screen] email + password
  ↓
[Category Preference] "What interests you?"
  - [ ] 🤖 Core AI Technologies (AI architectures, training methods)
  - [ ] 🏥 Industry Applications (healthcare, finance, transportation)
  - [ ] 💼 Business & Productivity (enterprise tools, automation)
  - [ ] 🎨 Creative & Media (art generation, content creation)
  - [ ] 🔬 Research & Science (academic breakthroughs, scientific AI)
  - [ ] ⚖️ Ethics & Policy (regulatory developments, ethical guidelines)
  ↓
[Topic Interest] "Pick 3 topics you follow"
  - Examples: LLMs, Vision, Robotics, NLP, etc.
  ↓
[Expertise Level] "Your experience level?"
  - Beginner / Intermediate / Advanced / Researcher
  ↓
[Notification Preference] "When should we send briefs?"
  - Morning (6 AM) / Evening (6 PM)
  - Timezone auto-detected
  ↓
[First Brief] (Pre-generated, curated examples)
  ↓
END (Onboarded)
```

### Flow 2: Daily Login → Read Brief → Explore Content

```
START (Logged-in User)
  ↓
[Home Screen]
  - AI Fitness Score (prominently displayed)
  - Today's brief with 6 category tabs
  ↓
[Tap Category Tab] e.g., "🤖 Core AI"
  ↓
[Content List] 4-6 items with:
  - Source badge (HN, ArXiv, etc.)
  - Title + 1-line summary
  - Engagement (views, bookmark button)
  ↓
[User Action]
  - Tap to expand → Full summary + original source link
  - Bookmark → Added to saved list
  - Share → Copy link / Send to friend
  - Mark read → Tracked for personalization
  ↓
[Switch Category] Easy tab switching between 6 categories
  ↓
END (Briefly informed, fitness score updated)
```

### Flow 3: Settings → Personalization Preferences

```
START (Settings Screen)
  ↓
[My Profile] (name, avatar, bio)
  ↓
[Category Preferences] Update earlier choices
  ↓
[Topic Interests] Add/remove topics
  ↓
[Source Weights] Trust levels (HN vs Reddit, etc.)
  ↓
[Notification Settings]
  - Time of day
  - Frequency (daily/weekly/off)
  - Content types
  ↓
[Privacy Settings]
  - Data sharing
  - Analytics tracking
  ↓
[Account] (logout, delete account, password change)
  ↓
END (Preferences saved, personalization re-computed)
```

---

## Part 4: Wireframes & Screen Design

### Screen 1: Onboarding - Category Selection

```
┌─────────────────────────────────┐
│ ← Back          Step 1 of 3     │
├─────────────────────────────────┤
│                                 │
│  What interests you most?       │
│                                 │
│  We'll tailor your brief        │
│  based on your focus.           │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ✓ 🤖 Core AI Technologies  │ │
│ │   AI architectures,        │ │
│ │   training methods         │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │   🏥 Industry Applications  │ │
│ │   Healthcare, finance,      │ │
│ │   transportation            │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │   💼 Business & Productivity│ │
│ │   Enterprise tools,         │ │
│ │   automation                │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │   🎨 Creative & Media       │ │
│ │   Art generation, content   │ │
│ │   creation tools            │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │   🔬 Research & Science     │ │
│ │   Academic breakthroughs,   │ │
│ │   scientific AI             │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │   ⚖️ Ethics & Policy        │ │
│ │   Regulatory developments,  │ │
│ │   ethical guidelines        │ │
│ └─────────────────────────────┘ │
│                                 │
│              [Continue ]        │
│                                 │
└─────────────────────────────────┘
```

### Screen 2: Home - Daily Brief with Fitness Score

```
┌──────────────────────────────────┐
│ ☀️ Morning | Settings      ⚙️    │
├──────────────────────────────────┤
│                                  │
│  Your AI Fitness Score           │
│                                  │
│           ╭───────╮              │
│          │   75   │              │
│          │  pts   │              │
│          ╰───────╯               │
│         🔥 8 day streak          │
│    You're on fire! Keep going.   │
│                                  │
├──────────────────────────────────┤
│  🤖 Core AI | 🏥 Industry | 💼 Business | 🎨 Creative | 🔬 Research | ⚖️ Ethics  │
├──────────────────────────────────┤
│                                  │
│ ┌──────────────────────────────┐ │
│ │ HN  ▸ "Grok-2 released..."  │ │
│ │                              │ │
│ │ Multimodal AI model with    │ │
│ │ improved reasoning...       │ │
│ │                              │ │
│ │ [🔖] [👁️ 243] [→]          │ │
│ └──────────────────────────────┘ │
│                                  │
│ ┌──────────────────────────────┐ │
│ │ ArX ▸ "Vision Transformer..." │ │
│ │                              │ │
│ │ Novel approach to image     │ │
│ │ classification...           │ │
│ │                              │ │
│ │ [🔖] [👁️ 156] [→]          │ │
│ └──────────────────────────────┘ │
│                                  │
│ [See all 12 items in category ] │
│                                  │
└──────────────────────────────────┘
```

### Screen 3: Brief Detail - Expanded Article View

```
┌──────────────────────────────────┐
│ ← Home                          ⋯ │
├──────────────────────────────────┤
│                                  │
│ Hacker News ▸ Published 2 hrs ago│
│                                  │
│ "Introducing Grok-2: Open-Source│
│  Multimodal AI with Advanced    │
│  Reasoning Capabilities"        │
│                                  │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                  │
│ 🤖 Category: Core AI Technologies │
│ 👨‍💼 For: Researchers & Engineers │
│                                  │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                  │
│ AI SUMMARY                       │
│ ────────────────────            │
│                                  │
│ Grok-2 introduces multimodal    │
│ capabilities with reasoning over│
│ images and text. Architecture   │
│ uses mixture-of-experts with    │
│ 314B parameters. Performance    │
│ exceeds GPT-4V on benchmarks.   │
│ Implications: Opens door for    │
│ open-weight multimodal models   │
│ and reduced API dependencies... │
│                                  │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                  │
│ [Read Full Article ]            │
│ [Bookmark] [Share] [More]       │
│                                  │
└──────────────────────────────────┘
```

### Screen 4: AI Fitness Score Details

```
┌──────────────────────────────────┐
│ ← Home        Your AI Fitness   │
├──────────────────────────────────┤
│                                  │
│           ╭───────╮              │
│          │   75   │              │
│          │  pts   │              │
│          ╰───────╯               │
│                                  │
│ Great progress this week! 📈     │
│                                  │
├──────────────────────────────────┤
│ BREAKDOWN                        │
├──────────────────────────────────┤
│                                  │
│ Engagement Depth       ▓▓▓▓░ 18  │
│ Diversified Learning   ▓▓▓░░ 15  │
│ Category Coverage      ▓▓░░░ 12  │
│ Topic Exploration      ▓▓▓▓░ 18  │
│ Consistency Bonus      ▓▓▓▓▓ 12  │
│                                  │
├──────────────────────────────────┤
│ ACHIEVEMENTS                     │
├──────────────────────────────────┤
│                                  │
│ 🔥 8-Day Streak                 │
│    Keep reading daily for 14+   │
│                                  │
│ 🎓 Polymath                     │
│    Explore 5+ topics in a week  │
│                                  │
│ 🌍 Balanced Learner             │
│    Read from all 3 categories   │
│    [Unlocked on day 5]          │
│                                  │
│ 🚀 Trend Setter (Locked)        │
│    Save 50+ trending items      │
│                                  │
└──────────────────────────────────┘
```

### Screen 5: Settings - Preferences Management

```
┌──────────────────────────────────┐
│ ← Home                 Settings  │
├──────────────────────────────────┤
│                                  │
│ Profile                          │
│ ─────────────────────────────    │
│ Name: Sarah Chen              ✎  │
│ Email: sarah@research.ai     ✎   │
│ Avatar: [Profile pic]         ✎  │
│                                  │
├──────────────────────────────────┤
│ PREFERENCES                      │
│ ─────────────────────────────    │
│                                  │
│ My Interests                     │
│  ✓ NEW MODELS           > Edit   │
│  ✓ NEW USE CASES                │
│  ✓ NEW RELEASES                 │
│                                  │
│ Topics (3 selected)              │
│  ✓ Large Language Models         │
│  ✓ Vision Models                 │
│  ✓ Reinforcement Learning        │
│                    > Add more     │
│                                  │
│ Expertise Level                  │
│  ⦿ Researcher                    │
│  ○ Advanced                      │
│  ○ Intermediate                  │
│                                  │
├──────────────────────────────────┤
│ NOTIFICATIONS                    │
│ ─────────────────────────────    │
│                                  │
│ Email Brief                      │
│  Time: 6:00 AM  > Change         │
│  Frequency: Daily               │
│  Categories: All                │
│                                  │
│ Push Notifications              │
│  [Toggle enabled]              │
│                                  │
├──────────────────────────────────┤
│ [Save Changes]                  │
│                                  │
└──────────────────────────────────┘
```

---

## Part 5: Component Interactions & Animations

### Animation 1: Brief Load (Staggered Appearance)

```
Timeline: 300ms total

0ms:    [Content item 1 skeleton screen visible]
        [Content item 2, 3, 4 fading in below]

150ms:  [Item 1 content loaded, fades in smoothly]
        [Item 2 skeleton fades to content]

300ms:  [All items visible, list is interactive]

Easing: ease-out (natural deceleration)
```

### Animation 2: Fitness Score Unlock (Celebration)

```
Timeline: 800ms total

0ms:    Achievement badge appears (scale 0 → 1)
        Confetti particles emerge from center

200ms:  Badge scales slightly larger (1 → 1.1)
        Flame icon rotates 360°

400ms:  Confetti particles fade out
        Sound effect plays (optional, with fallback)

800ms:  Badge settles at 1) scale
        Leaderboard position updates (if applicable)
```

### Animation 3: Category Tab Switch (Parallax)

```
Timeline: 200ms

0ms:    User taps "Use Cases" tab
        Active tab indicator slides left
        Content list fades (opacity 1 → 0)

100ms:  Content region fully faded
        New category content starts loading

150ms:  New content appears (opacity 0 → 1)
        Parallax effect: content slides up slightly

200ms:  Animation complete
```

---

## Part 6: Dark Mode Strategy

### Implementation

```
CSS Variables for all colors
Media query: prefers-color-scheme: dark
Automatic theme detection (iOS/Android)
Manual toggle in settings with persistence
```

### Key Differences

| Element | Light (Default) | Dark |
|---------|---|---|
| Background | gray-50 | gray-900 |
| Card | white | gray-800 |
| Text (primary) | gray-900 | gray-50 |
| Text (secondary) | gray-600 | gray-400 |
| Dividers | gray-200 | gray-700 |
| Shadow | soft black | soft white |

**Contrast**: All foreground/background pairs maintain 4.5:1+ contrast ratio in both modes

---

## Part 7: Responsive Design Breakpoints

### Target Widths

- **Phone** (`sm`): 320px - 480px (iphone SE, small Androids)
- **Phone** (`md`): 481px - 600px (iphone 12/13, standard Androids)
- **Tablet** (`lg`): 601px - 1024px (iPad, tablets)
- **Desktop** (`xl`): 1025px+ (monitors)

### Optimization by Breakpoint

**Mobile (≤600px)**:
- Single column layout
- Bottom navigation (easier thumb reach)
- Simplified fitness score display (circle only)
- Stacked category tabs with horizontal scroll

**Tablet (601px - 1024px)**:
- Two-column layout possible
- Sidebar navigation
- Expanded fitness score breakdown
- Grid of achievements

**Desktop (≥1025px)**:
- Three-column layout (nav | content | sidebar)
- Fitness leaderboard in sidebar
- Tabbed interface with more options
- Advanced filtering and search

---

## Part 8: Accessibility Requirements

### WCAG 2.1 AA Compliance

**Visual**:
- Color contrast: 4.5:1 for normal text, 3:1 for large text
- No information conveyed by color alone (use icons + text)
- Focus indicators visible (2px outline, contrast 3:1)

**Motor**:
- All navigation keyboard accessible
- Touch targets: 44x44px minimum
- No hover-only content
- Gestures have keyboard alternatives

**Hearing**:
- All audio has captions (for future notification sounds)
- Animations are not critical to understanding

**Cognitive**:
- Consistent navigation patterns
- Clear language (avoid jargon)
- Error messages specific and actionable
- Spelling error suggestions

### Testing Checklist

- [ ] Keyboard navigation (Tab through all interactive elements)
- [ ] Screen reader test (JAWS, NVDA, VoiceOver)
- [ ] Color contrast check (WebAIM tool, 4.5:1)
- [ ] Mobile accessibility (Chrome DevTools audit)
- [ ] Motion sensitivity (respects prefers-reduced-motion)

---

## Part 9: Data Density & Information Hierarchy

### Brief Item (List View)

**Primary Information** (Always visible):
- Source badge (HN, ArXiv, etc.)
- Title (blue link color)
- One-line summary (14px gray-600)

**Secondary Information** (Tap to reveal):
- Publication date (gray-400)
- View count / Engagement metric (gray-400)
- Category tag (colored badge)

**Tertiary Information** (In expanded view):
- Full summary (AI-generated)
- Full source link
- Author (when available)
- Comments/discussion link

### Home Screen (Information Priority)

1. **Fitness Score** (emotional check-in)
2. **Streak Status** (motivation)
3. **Today's Brief** (main product)
4. **Category Tabs** (navigation)
5. **Content Items** (browsable)
6. **CTA to Settings** (optional)

---

## Part 10: Validation States & Error Handling

### Error States (Never shame the user)

**Network Error**:
```
[Offline Icon] You're offline
Your last 48 hours of briefs are cached.
Sync will happen automatically when online.
[Try Again] [Settings]
```

**API Failure**:
```
[Alert Icon] Something didn't load
We're having temporary issues.
Please try again in a few moments.
[Retry] [Support]
```

**No Content** (rare):
```
[Empty State] No new content yet
We're still aggregating from sources.
Check back in a few hours.
[Refresh] [Customize Topics]
```

### Success States (Celebrate wins)

**Bookmark Added**:
```
[Checkmark] Article saved to reading list
Appears briefly at top, auto-dismisses after 3 seconds
```

**Streak Maintained**:
```
[Flame] 8-day streak! 🔥
Appears on home screen after daily read
```

---

## Part 11: Onboarding Variants

### For Researchers
```
Emphasis: NEW MODELS, deep technical content
Topics: LLMs, Vision, Graph Neural Networks
Expertise: Advanced/Researcher
Brief format: Detailed architecture breakdowns
```

### For Engineers
```
Emphasis: NEW USE CASES, practical applications
Topics: LLMs, Robotics, Optimization
Expertise: Intermediate/Advanced
Brief format: Implementation patterns, code examples
```

### For Executives
```
Emphasis: NEW RELEASES, market implications
Topics: All emerging tech, business impact
Expertise: Beginner/Intermediate
Brief format: Executive summary, business implications
```

---

## Part 12: Performance Design Details

### Progressive Loading States

**Initial Render** (100ms):
- App shell (header, nav, skeleton screens)
- Recent briefs (cached)

**Progressive Enhancement** (200-500ms):
- New brief (fetched from API)
- Fitness score (computed)
- Leaderboard position (fetched)

**Lazy Loading** (on demand):
- Full article summaries (on tap)
- Topic recommendations (on scroll)
- Historical data (on settings view)

### Perceived Performance Optimizations

- Skeleton screens (vs blank space)
- Progressive reveals (vs sudden appearance)
- Micro-interactions (vs no feedback)
- Optimistic updates (vs waiting for server)

---

## Part 13: Design Tokens (CSS Variables)

### Sample Implementation

```css
/* Colors */
:root {
  --color-primary: #5B7EFF;
  --color-success: #22C55E;
  --color-warning: #FBBF24;
  --color-error: #EF4444;
  
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #F9FAFB;
  --color-text-primary: #111827;
  --color-text-secondary: #4B5563;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  
  /* Typography */
  --font-size-h1: 32px;
  --font-size-body: 14px;
  --line-height-tight: 1.2;
  --line-height-normal: 1.5;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  
  /* Animations */
  --transition-fast: 150ms ease-out;
  --transition-normal: 300ms ease-out;
}

/* Dark Mode */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary: #111827;
    --color-text-primary: #F9FAFB;
    /* ... more overrides */
  }
}
```

---

## Part 14: Component States Matrix

### Button States

| State | Appearance | Behavior |
|-------|-----------|----------|
| Default | Blue bg, white text | Fully interactive |
| Hover | Darker blue, white text | Cursor pointer |
| Active | Even darker blue | User pressed down |
| Disabled | Gray bg, gray text | cursor-not-allowed |
| Loading | Spinner animation | Disable until done |
| Success | Green bg + checkmark | Auto-dismiss after 2s |

### Card States

| State | Appearance | Behavior |
|-------|-----------|----------|
| Default | White bg, subtle shadow | Fully interactive |
| Hover | Slight shadow increase | cursor-pointer |
| Read | Lighter gray text | Visually de-emphasized |
| Bookmarked | Blue border left | Edit delete visible |
| Loading | Skeleton content | Pulsing animation |

---

## Part 15: Sign-Off & Approval

### Design Review Checklist

- [ ] All screens designed for 3 breakpoints (mobile, tablet, desktop)
- [ ] Dark mode styles defined for all components
- [ ] Animations reviewed for smoothness + accessibility
- [ ] Component library complete (15+ reusable components)
- [ ] Onboarding flows tested for clarity
- [ ] Accessibility audit passed (WCAG 2.1 AA)
- [ ] Color contrast verified (4.5:1 minimum)
- [ ] Error states designed (no shame language)
- [ ] Progressive loading states defined
- [ ] Design tokens documented for engineering

### Next Steps for Engineering

1. **Frontend Developer** (Epic 5):
   - Implement component library (React + TailwindCSS)
   - Build responsive layouts using design tokens
   - Integrate animations (Framer Motion)

2. **Interactive Prototype**:
   - Create high-fidelity prototype (Figma)
   - Usability test with 5-10 target users
   - Iterate based on feedback

3. **Design System Maintenance**:
   - Keep design tokens in sync with frontend
   - Document component usage guidelines
   - Plan quarterly design reviews

---

**Design System Status**: READY FOR FRONTEND IMPLEMENTATION  
**Designer**: Sally  
**Date**: April 3, 2026  
**Next Review**: During Sprint 2 implementation
