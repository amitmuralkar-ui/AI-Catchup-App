'use client'

import { useEffect, useState } from 'react'
import { Home, BarChart3, Bookmark, User, Trophy } from 'lucide-react'

import OnboardingScreen from '@/components/OnboardingScreen'
import HomeScreen from '@/components/HomeScreen'
import DetailScreen from '@/components/DetailScreen'
import StatsScreen from '@/components/StatsScreen'
import SettingsScreen from '@/components/SettingsScreen'
import SavedScreen from '@/components/SavedScreen'
import LeaderboardScreen from '@/components/LeaderboardScreen'
import { useAppStore } from '@/lib/store'

const NAV_ITEMS = [
  { screen: 'home',        icon: Home,      label: 'Today' },
  { screen: 'leaderboard', icon: Trophy,    label: 'Leaderboard' },
  { screen: 'fitness',     icon: BarChart3, label: 'Stats' },
  { screen: 'saved',       icon: Bookmark,  label: 'Saved' },
  { screen: 'settings',    icon: User,      label: 'You' },
]

const NAV_SCREENS = new Set(['home', 'leaderboard', 'fitness', 'saved', 'settings'])

export default function AICatchUpApp() {
  const [isMounted, setIsMounted] = useState(false)
  const { currentScreen, selectedArticle, setCurrentScreen, setSelectedArticle, userProfile } = useAppStore()

  useEffect(() => {
    setIsMounted(true)
    // Apply persisted dark mode preference on mount
    document.documentElement.classList.toggle('dark', userProfile.theme === 'dark')
  }, [])

  if (!isMounted) {
    return <div style={{ minHeight: '100vh', background: 'var(--bg)' }} />
  }

  const handleScreenChange = (screen: string, article?: any) => {
    setCurrentScreen(screen as any)
    if (article) setSelectedArticle(article)
  }

  const showNav = NAV_SCREENS.has(currentScreen)

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':  return <OnboardingScreen />
      case 'home':        return <HomeScreen onNavigate={handleScreenChange} />
      case 'saved':       return <SavedScreen onNavigate={handleScreenChange} />
      case 'detail':      return <DetailScreen article={selectedArticle} onBack={() => handleScreenChange('home')} />
      case 'fitness':     return <StatsScreen onBack={() => handleScreenChange('home')} onNavigateToCategory={() => handleScreenChange('home')} />
      case 'leaderboard': return <LeaderboardScreen onBack={() => handleScreenChange('home')} />
      case 'settings':    return <SettingsScreen onBack={() => handleScreenChange('home')} />
      default:            return <OnboardingScreen />
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ minHeight: '100vh', paddingBottom: showNav ? '64px' : 0 }}>
        {renderScreen()}
      </div>

      {showNav && (
        <div style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
          background: 'var(--surface)', borderTop: '1px solid var(--border)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-around',
            maxWidth: '640px', margin: '0 auto', height: '64px', padding: '0 8px',
          }}>
            {NAV_ITEMS.map(({ screen, icon: Icon, label }) => {
              const active = currentScreen === screen
              return (
                <button
                  key={screen}
                  onClick={() => handleScreenChange(screen)}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
                    background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px',
                    color: active ? 'var(--accent)' : 'var(--text-3)', minWidth: '48px',
                  }}
                >
                  <Icon size={20} />
                  <span style={{ fontSize: '10px', fontWeight: 500 }}>{label}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
