'use client'

import { useState, useEffect, useRef } from 'react'
import { useAppStore } from '@/lib/store'

type Step = 'interests' | 'expertise' | 'name'

const INTERESTS = [
  {
    id: 'core_ai_technologies',
    label: 'Core AI & Models',
    description: 'Architectures, benchmarks, model releases',
  },
  {
    id: 'industry_applications',
    label: 'Industry Applications',
    description: 'Healthcare, finance, transportation and more',
  },
  {
    id: 'business_productivity',
    label: 'Business & Productivity',
    description: 'Enterprise tools, workflow automation',
  },
  {
    id: 'creative_media',
    label: 'Creative & Media',
    description: 'Art, content creation, entertainment',
  },
  {
    id: 'research_science',
    label: 'Research & Science',
    description: 'Academic papers, scientific breakthroughs',
  },
  {
    id: 'ethics_policy',
    label: 'Ethics & Policy',
    description: 'Regulation, safety, societal impact',
  },
]

const EXPERTISE_OPTIONS = [
  {
    id: 'beginner' as const,
    label: 'Give me the highlights',
    description: 'Plain English, key point only',
  },
  {
    id: 'intermediate' as const,
    label: 'Balanced depth',
    description: 'Context + key details, no jargon',
  },
  {
    id: 'expert' as const,
    label: 'Full technical detail',
    description: 'Architecture, benchmarks, methodology',
  },
]

const STEP_ORDER: Step[] = ['interests', 'expertise', 'name']

export default function OnboardingScreen() {
  const { userProfile, updateProfile, completeOnboarding } = useAppStore()
  const [step, setStep] = useState<Step>('interests')
  const [visible, setVisible] = useState(true)
  const [name, setName] = useState('')
  const nameInputRef = useRef<HTMLInputElement>(null)

  const selectedInterests = userProfile.selectedInterests
  const expertiseLevel = userProfile.expertiseLevel

  // Auto-focus name input when step 3 appears
  useEffect(() => {
    if (step === 'name') {
      setTimeout(() => nameInputRef.current?.focus(), 160)
    }
  }, [step])

  const toggleInterest = (id: string) => {
    const updated = selectedInterests.includes(id)
      ? selectedInterests.filter((i) => i !== id)
      : [...selectedInterests, id]
    updateProfile({ selectedInterests: updated })
  }

  const transitionTo = (next: Step) => {
    setVisible(false)
    setTimeout(() => {
      setStep(next)
      setVisible(true)
    }, 150)
  }

  const handleContinue = () => {
    const idx = STEP_ORDER.indexOf(step)
    if (step === 'name') {
      const trimmed = name.trim()
      if (trimmed) {
        try { localStorage.setItem('userName', trimmed) } catch {}
      }
      completeOnboarding()
      return
    }
    transitionTo(STEP_ORDER[idx + 1])
  }

  const handleBack = () => {
    const idx = STEP_ORDER.indexOf(step)
    if (idx > 0) transitionTo(STEP_ORDER[idx - 1])
  }

  const continueDisabled =
    (step === 'interests' && selectedInterests.length === 0) ||
    (step === 'name' && name.trim().length < 1)

  const stepIndex = STEP_ORDER.indexOf(step)

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Back button */}
      <div className="h-14 flex items-center px-5">
        {stepIndex > 0 && (
          <button
            onClick={handleBack}
            className="flex items-center gap-1 text-sm font-medium"
            style={{ color: 'var(--text-2)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back
          </button>
        )}
      </div>

      {/* Content */}
      <div
        className="flex-1 px-5 pb-8 overflow-y-auto"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 150ms ease',
        }}
      >
        {/* Step dots */}
        <div className="flex items-center gap-2 mb-8">
          {STEP_ORDER.map((s, i) => (
            <div
              key={s}
              style={{
                height: '6px',
                borderRadius: '3px',
                background: i === stepIndex ? 'var(--accent)' : 'var(--border-strong)',
                width: i === stepIndex ? '18px' : '6px',
                transition: 'all 200ms ease',
              }}
            />
          ))}
        </div>

        {/* Step 1 — Interests */}
        {step === 'interests' && (
          <>
            <h1 className="font-bold mb-2" style={{ fontSize: '26px', lineHeight: '1.2', color: 'var(--text-1)' }}>
              What kind of AI coverage<br />matters to you?
            </h1>
            <p className="mb-6" style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)' }}>
              Select all that apply — you can change this anytime.
            </p>
            <div className="flex flex-col gap-3">
              {INTERESTS.map((interest) => {
                const checked = selectedInterests.includes(interest.id)
                return (
                  <button
                    key={interest.id}
                    onClick={() => toggleInterest(interest.id)}
                    className="content-card flex items-center gap-3 p-4 text-left w-full"
                    style={{
                      borderColor: checked ? 'var(--accent)' : undefined,
                      background: checked ? 'var(--accent-light)' : 'var(--surface)',
                    }}
                  >
                    {/* Checkbox */}
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '4px',
                        border: checked ? 'none' : '1.5px solid var(--border-strong)',
                        background: checked ? 'var(--accent)' : 'transparent',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 120ms ease',
                      }}
                    >
                      {checked && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="1.5,5 4,7.5 8.5,2" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-1)' }}>
                        {interest.label}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-3)', marginTop: '2px' }}>
                        {interest.description}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {/* Step 2 — Expertise */}
        {step === 'expertise' && (
          <>
            <h1 className="font-bold mb-2" style={{ fontSize: '26px', lineHeight: '1.2', color: 'var(--text-1)' }}>
              How deep do you want<br />to go?
            </h1>
            <p className="mb-6" style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)' }}>
              We tailor the summary depth to your level.
            </p>
            <div className="flex flex-col gap-3">
              {EXPERTISE_OPTIONS.map((option) => {
                const selected = expertiseLevel === option.id
                return (
                  <button
                    key={option.id}
                    onClick={() => updateProfile({ expertiseLevel: option.id })}
                    className="content-card flex items-center gap-3 p-4 text-left w-full"
                    style={{
                      borderColor: selected ? 'var(--accent)' : undefined,
                      background: selected ? 'var(--accent-light)' : 'var(--surface)',
                    }}
                  >
                    {/* Radio */}
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        border: selected ? 'none' : '1.5px solid var(--border-strong)',
                        background: selected ? 'var(--accent)' : 'transparent',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 120ms ease',
                      }}
                    >
                      {selected && (
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white' }} />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-1)' }}>
                        {option.label}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-3)', marginTop: '2px' }}>
                        {option.description}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {/* Step 3 — Name */}
        {step === 'name' && (
          <>
            <h1 className="font-bold mb-2" style={{ fontSize: '26px', lineHeight: '1.2', color: 'var(--text-1)' }}>
              What should we call you?
            </h1>
            <p className="mb-6" style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)' }}>
              We&rsquo;ll use this to personalise your briefing.
            </p>
            <input
              ref={nameInputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !continueDisabled) handleContinue() }}
              placeholder="Your name"
              style={{
                width: '100%',
                padding: '13px 14px',
                border: '1.5px solid var(--border)',
                borderRadius: '10px',
                fontFamily: 'inherit',
                fontSize: '15px',
                color: 'var(--text-1)',
                background: 'var(--surface)',
                outline: 'none',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'var(--accent)' }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border)' }}
            />
          </>
        )}

        {/* Continue / CTA button */}
        <button
          onClick={handleContinue}
          disabled={continueDisabled}
          className="btn-primary mt-8"
        >
          {step === 'name' ? 'Start my briefing' : 'Continue'}
        </button>
      </div>
    </div>
  )
}
