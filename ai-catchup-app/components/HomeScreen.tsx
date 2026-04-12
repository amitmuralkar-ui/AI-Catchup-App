'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { Video } from 'lucide-react'

interface HomeScreenProps {
  onNavigate: (screen: string, article?: any) => void
}

const CATEGORIES = [
  { id: 'all',                   label: 'All' },
  { id: 'core_ai_technologies',  label: 'Core AI' },
  { id: 'industry_applications', label: 'Industry' },
  { id: 'business_productivity', label: 'Business' },
  { id: 'research_science',      label: 'Research' },
  { id: 'creative_media',        label: 'Creative' },
  { id: 'ethics_policy',         label: 'Ethics' },
]

const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label])
)

function getGreeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
}

function getReadTime(item: any): string {
  if (item.type === 'video') return `${Math.ceil((item.duration as number) / 60)} min video`
  return item.time ?? '3 min read'
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const { contentItems, userProfile, markArticleRead, markVideoWatched, updateStreak } = useAppStore()
  const [selectedCategory, setSelectedCategory] = useState(
    () => userProfile.selectedInterests.length > 0 ? userProfile.selectedInterests[0] : 'all'
  )
  const [userName, setUserName] = useState('')

  useEffect(() => {
    updateStreak()
    try {
      const stored = localStorage.getItem('userName')
      if (stored) setUserName(stored)
    } catch {}
  }, [updateStreak])

  const filteredItems = contentItems.filter((item) => {
    if (selectedCategory !== 'all') return item.category === selectedCategory
    if (userProfile.selectedInterests.length === 0) return true
    return userProfile.selectedInterests.includes(item.category)
  })

  const greeting = `${getGreeting()}${userName ? `, ${userName}` : ''}.`

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)', paddingBottom: '80px' }}>

      {/* ── Header ── */}
      <div style={{ padding: '64px 20px 16px', background: 'var(--bg)' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1.2, color: 'var(--text-1)' }}>
          {greeting}
        </h1>
        <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', marginTop: '4px' }}>
          {formatDate()} &nbsp;·&nbsp; {filteredItems.length} items today
        </p>
      </div>

      {/* ── Divider ── */}
      <div style={{ height: '1px', background: 'var(--border)', flexShrink: 0 }} />

      {/* ── Category pills ── */}
      <div style={{ display: 'flex', gap: '8px', padding: '12px 20px', overflowX: 'auto', flexShrink: 0, scrollbarWidth: 'none' }}>
        {CATEGORIES.map((cat) => {
          const isInterest =
            cat.id === 'all' ||
            userProfile.selectedInterests.length === 0 ||
            userProfile.selectedInterests.includes(cat.id)
          const isActive = selectedCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '5px 12px',
                borderRadius: '20px',
                border: isActive ? '1px solid var(--accent)' : '1px solid var(--border)',
                background: isActive ? 'var(--accent-light)' : 'var(--bg)',
                color: isActive ? 'var(--accent)' : 'var(--text-2)',
                fontSize: '12px',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                opacity: isInterest ? 1 : 0.4,
                flexShrink: 0,
              }}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* ── Divider ── */}
      <div style={{ height: '1px', background: 'var(--border)', flexShrink: 0 }} />

      {/* ── Feed ── */}
      <div style={{ flex: 1, padding: '16px 20px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '640px', margin: '0 auto' }}>
          {filteredItems.map((item) => {
            const isRead = !!item.read
            const source = item.type === 'video' ? (item as any).channelName : item.source
            const readTime = getReadTime(item)
            const categoryLabel = CATEGORY_LABELS[item.category] ?? item.category

            return (
              <div
                key={`${item.type}-${item.id}`}
                onClick={() => {
                  if (item.type === 'video') markVideoWatched(item.id as string)
                  else markArticleRead(item.id as number)
                  onNavigate('detail', item)
                }}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '16px',
                  cursor: 'pointer',
                  opacity: isRead ? 0.65 : 1,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  transition: 'border-color 120ms ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-strong)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)' }}
              >
                {/* Meta */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-3)', marginBottom: '6px' }}>
                  {item.type === 'video' && <Video size={11} style={{ flexShrink: 0 }} />}
                  <span>{categoryLabel}&nbsp;·&nbsp;{readTime}</span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '16px', fontWeight: 600, lineHeight: 1.35, color: 'var(--text-1)', marginBottom: '6px' }}>
                  {item.title}
                </h3>

                {/* Summary */}
                <p style={{
                  fontSize: '13px',
                  color: 'var(--text-2)',
                  lineHeight: 1.55,
                  marginBottom: '10px',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                  {item.summary}
                </p>

                {/* Footer */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>{source}</span>
                  {isRead && <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--success)' }}>✓</span>}
                </div>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
