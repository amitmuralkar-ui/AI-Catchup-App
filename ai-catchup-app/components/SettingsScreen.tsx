'use client'

import { useEffect, useState } from 'react'
import { useAppStore } from '@/lib/store'

interface SettingsScreenProps {
  onBack: () => void
}

const CATEGORY_LABELS: Record<string, string> = {
  core_ai_technologies:  'Core AI & Models',
  industry_applications: 'Industry Applications',
  business_productivity: 'Business & Productivity',
  creative_media:        'Creative & Media',
  research_science:      'Research & Science',
  ethics_policy:         'Ethics & Policy',
}

const EXPERTISE_LABELS: Record<string, string> = {
  beginner:     'Give me the highlights',
  intermediate: 'Balanced depth',
  expert:       'Full technical detail',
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

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      style={{
        width: '40px',
        height: '22px',
        borderRadius: '11px',
        background: on ? 'var(--success)' : 'var(--border-strong)',
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        transition: 'background 200ms ease',
        flexShrink: 0,
      }}
      aria-pressed={on}
    >
      <span style={{
        position: 'absolute',
        top: '3px',
        left: on ? '21px' : '3px',
        width: '16px',
        height: '16px',
        borderRadius: '50%',
        background: '#fff',
        transition: 'left 200ms ease',
      }} />
    </button>
  )
}

function ToggleRow({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '14px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <span style={{ fontSize: '15px', color: 'var(--text-1)' }}>{label}</span>
      <Toggle on={on} onToggle={onToggle} />
    </div>
  )
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const { userProfile, updateProfile, resetProgress } = useAppStore()
  const [userName, setUserName] = useState('')
  const [editingInterests, setEditingInterests] = useState(false)
  const [editingExpertise, setEditingExpertise] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [notifDaily, setNotifDaily] = useState(userProfile.notifications ?? false)
  const [notifWeekly, setNotifWeekly] = useState(false)

  useEffect(() => {
    setUserName(typeof window !== 'undefined' ? (localStorage.getItem('userName') ?? '') : '')
    setDarkMode(document.documentElement.classList.contains('dark'))

    // Re-read userName if it changes (e.g. after onboarding or reset)
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'userName') setUserName(e.newValue ?? '')
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggleDark = () => {
    const next = !darkMode
    document.documentElement.classList.toggle('dark', next)
    setDarkMode(next)
    updateProfile({ theme: next ? 'dark' : 'light' })
  }

  const toggleInterest = (id: string) => {
    const current = userProfile.selectedInterests
    const updated = current.includes(id)
      ? current.filter(x => x !== id)
      : [...current, id]
    updateProfile({ selectedInterests: updated })
  }

  const handleResetHistory = () => {
    const confirmed = window.confirm('This will reset all progress and return to onboarding. Continue?')
    if (confirmed) resetProgress()
  }

  const expertiseLevel = userProfile.expertiseLevel ?? 'intermediate'
  const expertiseLabel = EXPERTISE_LABELS[expertiseLevel] ?? expertiseLevel

  const interestList = userProfile.selectedInterests.length > 0
    ? userProfile.selectedInterests.map(id => CATEGORY_LABELS[id] ?? id).join(', ')
    : 'None selected'

  return (
    <div className="min-h-screen flex flex-col pb-24" style={{ background: 'var(--bg)' }}>

      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ background: 'var(--bg)' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1.2, color: 'var(--text-1)' }}>
          You
        </h1>
        <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', marginTop: '4px' }}>
          {userName ? `${userName} · ` : ''}{expertiseLabel} level
        </p>
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />

      <div className="flex-1 overflow-y-auto scrollbar-hide px-5">
        <div className="max-w-2xl mx-auto pb-10">

          {/* Interests */}
          <SectionHeader>Interests</SectionHeader>

          {!editingInterests ? (
            <div style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '14px 16px',
            }}>
              <p style={{ fontSize: '14px', color: 'var(--text-1)', lineHeight: 1.5, marginBottom: '10px' }}>
                {interestList}
              </p>
              <button
                onClick={() => setEditingInterests(true)}
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                Edit interests
              </button>
            </div>
          ) : (
            <div style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '14px 16px',
            }}>
              {Object.entries(CATEGORY_LABELS).map(([id, label]) => {
                const selected = userProfile.selectedInterests.includes(id)
                return (
                  <button
                    key={id}
                    onClick={() => toggleInterest(id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      width: '100%',
                      padding: '10px 0',
                      background: 'none',
                      border: 'none',
                      borderBottom: '1px solid var(--border)',
                      cursor: 'pointer',
                      textAlign: 'left' as const,
                    }}
                  >
                    <span style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '4px',
                      border: selected ? 'none' : '1.5px solid var(--border-strong)',
                      background: selected ? 'var(--accent)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      fontSize: '11px',
                      color: '#fff',
                    }}>
                      {selected ? '✓' : ''}
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-1)' }}>{label}</span>
                  </button>
                )
              })}
              <button
                onClick={() => setEditingInterests(false)}
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', padding: '10px 0 0', display: 'block' }}
              >
                Done
              </button>
            </div>
          )}

          {/* Expertise Level */}
          <SectionHeader>Expertise Level</SectionHeader>

          {!editingExpertise ? (
            <div style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '14px 16px',
            }}>
              <p style={{ fontSize: '14px', color: 'var(--text-1)', marginBottom: '10px' }}>
                {expertiseLabel} — {expertiseLevel}
              </p>
              <button
                onClick={() => setEditingExpertise(true)}
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                Change level
              </button>
            </div>
          ) : (
            <div style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '14px 16px',
            }}>
              {(['beginner', 'intermediate', 'expert'] as const).map((level) => {
                const selected = expertiseLevel === level
                return (
                  <button
                    key={level}
                    onClick={() => { updateProfile({ expertiseLevel: level }); setEditingExpertise(false) }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      width: '100%',
                      padding: '12px 0',
                      background: 'none',
                      border: 'none',
                      borderBottom: '1px solid var(--border)',
                      cursor: 'pointer',
                      textAlign: 'left' as const,
                    }}
                  >
                    <span style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      border: selected ? 'none' : '1.5px solid var(--border-strong)',
                      background: selected ? 'var(--accent)' : 'transparent',
                      flexShrink: 0,
                    }} />
                    <span style={{ fontSize: '14px', fontWeight: selected ? 600 : 400, color: selected ? 'var(--accent)' : 'var(--text-1)' }}>
                      {EXPERTISE_LABELS[level]}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* Notifications */}
          <SectionHeader>Notifications</SectionHeader>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            <ToggleRow
              label="Daily brief at 8:00 AM"
              on={notifDaily}
              onToggle={() => { setNotifDaily(p => !p); updateProfile({ notifications: !notifDaily }) }}
            />
            <ToggleRow
              label="Weekly summary"
              on={notifWeekly}
              onToggle={() => setNotifWeekly(p => !p)}
            />
          </div>

          {/* App */}
          <SectionHeader>App</SectionHeader>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            <ToggleRow label="Dark mode" on={darkMode} onToggle={toggleDark} />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 0',
                cursor: 'pointer',
              }}
              onClick={handleResetHistory}
            >
              <span style={{ fontSize: '15px', color: 'var(--destructive)' }}>Clear reading history</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
