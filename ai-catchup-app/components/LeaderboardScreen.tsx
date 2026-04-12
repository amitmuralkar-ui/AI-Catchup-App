'use client'

import { useMemo } from 'react'
import { useAppStore } from '@/lib/store'

interface LeaderboardScreenProps {
  onBack: () => void
}

interface LeaderboardEntry {
  rank: number
  name: string
  score: number
}

const weekEntries: LeaderboardEntry[] = [
  { rank: 1,  name: 'R. Chen',    score: 98 },
  { rank: 2,  name: 'K. Silva',   score: 96 },
  { rank: 3,  name: 'D. Patel',   score: 94 },
  { rank: 4,  name: 'M. Jordan',  score: 92 },
  { rank: 5,  name: 'A. Rivera',  score: 90 },
  { rank: 6,  name: 'T. Brooks',  score: 88 },
  { rank: 7,  name: 'L. Khan',    score: 86 },
  { rank: 8,  name: 'S. Park',    score: 84 },
  { rank: 9,  name: 'N. Ward',    score: 82 },
  { rank: 10, name: 'P. Diaz',    score: 80 },
]

const TOTAL_READERS = 247

export default function LeaderboardScreen({ onBack }: LeaderboardScreenProps) {
  const { userProfile } = useAppStore()

  const currentUserRow = useMemo(() => {
    const rank = Math.max(11, 110 - userProfile.fitnessScore)
    const percentile = Math.max(1, Math.round(((TOTAL_READERS - rank + 1) / TOTAL_READERS) * 100))
    return { rank, percentile }
  }, [userProfile.fitnessScore])

  const topFive = weekEntries.slice(0, 5)

  const userRank = Math.max(6, currentUserRow.rank) // ensure surrounding rows never overlap top-5
  const surroundingEntries: LeaderboardEntry[] = [
    { rank: userRank - 2, name: 'F. Yamamoto', score: userProfile.fitnessScore + 4 },
    { rank: userRank - 1, name: 'G. Okonkwo',  score: userProfile.fitnessScore + 2 },
    { rank: userRank,     name: 'You',          score: userProfile.fitnessScore },
    { rank: userRank + 1, name: 'H. Lindqvist', score: Math.max(0, userProfile.fitnessScore - 2) },
    { rank: userRank + 2, name: 'I. Ferreira',  score: Math.max(0, userProfile.fitnessScore - 4) },
  ]

  return (
    <div className="min-h-screen flex flex-col pb-24" style={{ background: 'var(--bg)' }}>

      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ background: 'var(--bg)' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1.2, color: 'var(--text-1)' }}>
          Leaderboard
        </h1>
        <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', marginTop: '4px' }}>
          This week · {TOTAL_READERS} readers
        </p>
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />

      <div className="flex-1 overflow-y-auto scrollbar-hide px-5">
        <div className="max-w-2xl mx-auto">

          {/* Your rank block */}
          <div style={{
            background: 'var(--accent-light)',
            border: '1px solid rgba(29,106,255,0.2)',
            borderRadius: '10px',
            padding: '14px 16px',
            margin: '20px 0 24px',
          }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent)' }}>
              Your rank: #{currentUserRow.rank}
            </p>
            <p style={{ fontSize: '11px', fontWeight: 400, color: 'var(--accent)', marginTop: '4px' }}>
              {userProfile.fitnessScore} pts · Top {currentUserRow.percentile}%
            </p>
          </div>

          {/* Top rankings */}
          <p style={{
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.07em',
            textTransform: 'uppercase' as const,
            color: 'var(--text-3)',
            marginBottom: '12px',
          }}>
            Top Rankings
          </p>

          <div style={{ borderTop: '1px solid var(--border)' }}>
            {topFive.map((entry) => (
              <div
                key={entry.rank}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <span style={{ width: '28px', fontSize: '13px', fontWeight: 600, color: 'var(--text-3)', textAlign: 'right' as const, marginRight: '12px' }}>
                  {entry.rank}
                </span>
                <span style={{ flex: 1, fontSize: '14px', fontWeight: 500, color: 'var(--text-1)' }}>
                  {entry.name}
                </span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-2)' }}>
                  {entry.score} pts
                </span>
              </div>
            ))}
          </div>

          {/* Gap indicator */}
          <div style={{
            borderTop: '1px dashed var(--border-strong)',
            textAlign: 'center' as const,
            padding: '8px 0',
            fontSize: '11px',
            color: 'var(--text-3)',
            letterSpacing: '0.1em',
          }}>
            · · ·
          </div>

          {/* Surrounding rows */}
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {surroundingEntries.map((entry) => {
              const isUser = entry.name === 'You'
              return (
                <div
                  key={entry.rank}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px 8px',
                    borderBottom: '1px solid var(--border)',
                    background: isUser ? 'var(--accent-light)' : 'transparent',
                    borderRadius: isUser ? '6px' : 0,
                  }}
                >
                  <span style={{
                    width: '28px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: isUser ? 'var(--accent)' : 'var(--text-3)',
                    textAlign: 'right' as const,
                    marginRight: '12px',
                  }}>
                    {entry.rank}
                  </span>
                  <span style={{
                    flex: 1,
                    fontSize: '14px',
                    fontWeight: isUser ? 600 : 500,
                    color: isUser ? 'var(--accent)' : 'var(--text-1)',
                  }}>
                    {entry.name}
                  </span>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: isUser ? 'var(--accent)' : 'var(--text-2)',
                  }}>
                    {entry.score} pts
                  </span>
                </div>
              )
            })}
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-3)', textAlign: 'center' as const, padding: '20px 0 32px' }}>
            Rankings are anonymous. Adjust visibility in settings.
          </p>

        </div>
      </div>
    </div>
  )
}
