'use client'

import { useAppStore } from '@/lib/store'

interface StatsScreenProps {
  onBack: () => void
  onNavigateToCategory?: (category: string) => void
}

const CATEGORY_LABELS: Record<string, string> = {
  core_ai_technologies:  'Core AI',
  industry_applications: 'Industry',
  business_productivity: 'Business',
  creative_media:        'Creative',
  research_science:      'Research',
  ethics_policy:         'Ethics',
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontSize: '11px',
      fontWeight: 600,
      letterSpacing: '0.07em',
      textTransform: 'uppercase' as const,
      color: 'var(--text-3)',
      marginBottom: '12px',
      marginTop: '24px',
    }}>
      {children}
    </p>
  )
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <span style={{ fontSize: '15px', color: 'var(--text-1)' }}>{label}</span>
      <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-2)' }}>{value}</span>
    </div>
  )
}

function CoverageBar({ pct, warning }: { pct: number; warning: boolean }) {
  return (
    <div style={{ height: '5px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
      <div style={{
        height: '100%',
        width: `${Math.min(100, pct)}%`,
        background: warning ? 'var(--warning)' : 'var(--accent)',
        borderRadius: '3px',
        transition: 'width 400ms ease',
      }} />
    </div>
  )
}

export default function StatsScreen({ onBack, onNavigateToCategory }: StatsScreenProps) {
  const { userProfile, contentItems, getCoolingCategories } = useAppStore()

  const articlesRead    = contentItems.filter(i => i.read && i.type === 'article').length
  const videosWatched   = contentItems.filter(i => i.read && i.type === 'video').length
  const primaryInterest = userProfile.selectedInterests[0]
  const deepDiverCount  = contentItems.filter(i => i.type === 'article' && i.read && i.category === primaryInterest).length
  const coolingCategories = getCoolingCategories()

  const history = Array.isArray(userProfile.fitnessHistory) ? userProfile.fitnessHistory : []
  const prevScore = history.length >= 2 ? history[history.length - 2]?.score ?? 0 : 0
  const scoreDiff = userProfile.fitnessScore - prevScore
  const trendPositive = scoreDiff >= 0

  // Coverage %: articles read in category / total articles in category
  const categories = userProfile.selectedInterests.length > 0
    ? userProfile.selectedInterests
    : Object.keys(CATEGORY_LABELS)

  const coverageData = categories.map((cat) => {
    const total = contentItems.filter(i => i.category === cat).length
    const read  = contentItems.filter(i => i.category === cat && i.read).length
    const pct   = total > 0 ? Math.round((read / total) * 100) : 0
    return { cat, pct, cooling: coolingCategories.includes(cat) }
  })

  const challenges = [
    {
      title: 'The Generalist',
      desc: 'Read from 4 different categories this week',
      progress: Math.min(userProfile.categoriesEngaged.length, 4),
      target: 4,
    },
    {
      title: 'Deep Diver',
      desc: 'Read 5 articles in your primary interest',
      progress: Math.min(deepDiverCount, 5),
      target: 5,
    },
    {
      title: 'Video Learner',
      desc: 'Watch 2 YouTube videos',
      progress: Math.min(videosWatched, 2),
      target: 2,
    },
  ]

  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 6)
  const weekLabel = `${weekStart.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} – ${weekEnd.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`

  return (
    <div className="min-h-screen flex flex-col pb-24" style={{ background: 'var(--bg)' }}>

      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ background: 'var(--bg)' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1.2, color: 'var(--text-1)' }}>
          Your AI Fitness
        </h1>
        <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', marginTop: '4px' }}>
          Week of {weekLabel}
        </p>
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />

      <div className="flex-1 overflow-y-auto scrollbar-hide px-5">
        <div className="max-w-2xl mx-auto">

          {/* Score block */}
          <div style={{ textAlign: 'center', padding: '24px 0 20px' }}>
            <div style={{
              fontSize: '56px',
              fontWeight: 700,
              color: 'var(--text-1)',
              lineHeight: 1,
              letterSpacing: '-2px',
            }}>
              {userProfile.fitnessScore}
            </div>
            <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', marginTop: '6px' }}>
              Fitness Score
            </div>
            {history.length >= 2 && (
              <div style={{
                fontSize: '13px',
                fontWeight: 500,
                color: trendPositive ? 'var(--success)' : 'var(--warning)',
                marginTop: '8px',
              }}>
                {trendPositive ? '↑' : '↓'} {Math.abs(scoreDiff)} pts from last week
              </div>
            )}
          </div>
          <div style={{ height: '1px', background: 'var(--border)' }} />

          {/* This week */}
          <SectionHeader>This Week</SectionHeader>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            <MetricRow label="Articles read"   value={`${articlesRead}`} />
            <MetricRow label="Videos watched"  value={`${videosWatched}`} />
            <MetricRow label="Streak"          value={`${userProfile.currentStreak} days`} />
          </div>

          {/* Coverage by topic */}
          <SectionHeader>Coverage by Topic</SectionHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {coverageData.map(({ cat, pct, cooling }) => (
              <div key={cat}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: cooling ? 'var(--warning)' : 'var(--text-2)' }}>
                    {CATEGORY_LABELS[cat] ?? cat}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: cooling ? 'var(--warning)' : 'var(--text-2)' }}>
                    {pct}%
                  </span>
                </div>
                <CoverageBar pct={pct} warning={cooling} />
                {cooling && (
                  <button
                    onClick={() => onNavigateToCategory?.(cat)}
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: 'var(--warning)',
                      marginTop: '4px',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      textAlign: 'left' as const,
                    }}
                  >
                    {CATEGORY_LABELS[cat]} is cooling — tap to catch up.
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Challenges */}
          <SectionHeader>Challenges</SectionHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingBottom: '32px' }}>
            {challenges.map((c) => {
              const done = c.progress >= c.target
              const pct  = Math.round((c.progress / c.target) * 100)
              return (
                <div
                  key={c.title}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '10px',
                    padding: '14px 16px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                    <div>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-1)' }}>{c.title}</span>
                      <p style={{ fontSize: '11px', color: 'var(--text-3)', marginTop: '2px' }}>{c.desc}</p>
                    </div>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: done ? 'var(--success)' : 'var(--text-2)',
                      flexShrink: 0,
                      marginLeft: '8px',
                    }}>
                      {c.progress} / {c.target}{done ? ' ✓' : ''}
                    </span>
                  </div>
                  <div style={{ marginTop: '10px', height: '5px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${Math.min(100, pct)}%`,
                      background: done ? 'var(--success)' : 'var(--accent)',
                      borderRadius: '3px',
                    }} />
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </div>
  )
}
