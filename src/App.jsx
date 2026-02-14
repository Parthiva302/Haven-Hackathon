import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import MoodCheckin from './components/MoodCheckin'
import ThoughtRelease from './components/ThoughtRelease'
import BreathingExercise from './components/BreathingExercise'
import GratitudeJar from './components/GratitudeJar'
import HeroSection from './components/HeroSection'
import SafeSpaceChat from './components/SafeSpaceChat'
import FloatingOrbs from './components/FloatingOrbs'
import ParticleField from './components/ParticleField'
import SplashScreen from './components/SplashScreen'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import ProfilePage from './components/ProfilePage'
import PopupFAB from './components/PopupFAB'
import CommunityFeelings from './components/CommunityFeelings'
import Onboarding from './components/Onboarding'
import WellnessGames from './components/WellnessGames'

const tabs = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'games', label: 'Wellness', icon: 'Zap' },
  { id: 'mood', label: 'Check-in', icon: 'Heart' },
  { id: 'breathe', label: 'Breathe', icon: 'Wind' },
  { id: 'release', label: 'Release', icon: 'CloudRain' },
  { id: 'gratitude', label: 'Gratitude', icon: 'Sparkles' },
  { id: 'chat', label: 'Safe Space', icon: 'MessageCircleHeart' },
  { id: 'community', label: 'Community', icon: 'MessageCircle' },
]

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [showSplash, setShowSplash] = useState(true)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [authPage, setAuthPage] = useState('login') // 'login' or 'register'

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('haven_dark_mode') === 'true'
  })
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('haven_user')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    // Only check onboarding if user is logged in
    if (user) {
      const hasOnboarded = localStorage.getItem(`haven_onboarding_${user.email}`)
      if (!hasOnboarded) {
        setShowOnboarding(true)
      }
    }
  }, [user])

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
    localStorage.setItem('haven_dark_mode', String(isDark))
  }, [isDark])

  // Persist user
  useEffect(() => {
    if (user) {
      localStorage.setItem('haven_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('haven_user')
    }
  }, [user])

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeTab])

  const handleLogin = (userData) => {
    setUser(userData)
    // On login, check onboarding specifically for this user
    const hasOnboarded = localStorage.getItem(`haven_onboarding_${userData.email}`)
    if (!hasOnboarded) {
      setShowOnboarding(true)
    }
  }

  const handleLogout = () => {
    setUser(null)
    setAuthPage('login')
    setActiveTab('home')
  }

  const addPoints = (points, reason = '') => {
    if (!user) return
    const newPoints = (user.points || 0) + points
    const updatedUser = { ...user, points: newPoints }
    setUser(updatedUser)
    localStorage.setItem('haven_user', JSON.stringify(updatedUser))
    
    // Also update in haven_users array
    const users = JSON.parse(localStorage.getItem('haven_users') || '[]')
    const userIndex = users.findIndex(u => u.email === user.email)
    if (userIndex >= 0) {
      users[userIndex].points = newPoints
      localStorage.setItem('haven_users', JSON.stringify(users))
    }
    
    console.log(`✅ +${points} points awarded! ${reason ? `(${reason})` : ''}`)
  }

  const handleOnboardingComplete = (data) => {
    // Merge onboarding data with user data
    const updatedUser = { ...user, ...data }
    setUser(updatedUser)
    localStorage.setItem(`haven_onboarding_${user.email}`, 'true')
    setShowOnboarding(false)

    // Also update the stored user in the users array if we want 100% consistency, 
    // but for now updating session and localStorage user is enough.
    // Ideally we update the 'database' (haven_users array) too.
    const users = JSON.parse(localStorage.getItem('haven_users') || '[]')
    const userIndex = users.findIndex(u => u.email === user.email)
    if (userIndex >= 0) {
      users[userIndex] = { ...users[userIndex], ...data }
      localStorage.setItem('haven_users', JSON.stringify(users))
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HeroSection onNavigate={setActiveTab} user={user} />
      case 'games':
        return <WellnessGames onAddPoints={addPoints} />
      case 'mood':
        return <MoodCheckin onAddPoints={addPoints} />
      case 'breathe':
        return <BreathingExercise onAddPoints={addPoints} />
      case 'release':
        return <ThoughtRelease />
      case 'gratitude':
        return <GratitudeJar />
      case 'chat':
        return <SafeSpaceChat />
      case 'community':
        return <CommunityFeelings />
      case 'profile':
        return <ProfilePage user={user} onNavigate={setActiveTab} onLogout={handleLogout} />
      default:
        return <HeroSection onNavigate={setActiveTab} />
    }
  }

  // Auth Flow
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />
  }

  if (!user) {
    return (
      <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${isDark ? 'bg-slate-900 text-slate-200' : 'bg-gradient-to-br from-sage-50 to-lavender-50 text-slate-800'}`}>
        <div className="fixed inset-0 pointer-events-none">
          <FloatingOrbs />
          <ParticleField isDark={isDark} />
        </div>

        <div className="relative z-10 w-full">
          <div className="absolute top-6 left-6 z-50">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sage-400 to-lavender-400 flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-sage-600 to-lavender-600 bg-clip-text text-transparent" style={{ fontFamily: 'Poppins, sans-serif' }}>Haven</span>
            </div>
          </div>

          {authPage === 'register' ? (
            <RegisterPage onNavigate={setAuthPage} onLogin={handleLogin} />
          ) : (
            <LoginPage onNavigate={setAuthPage} onLogin={handleLogin} />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${isDark ? 'bg-slate-900 text-slate-200' : 'bg-gradient-to-br from-sage-50 to-lavender-50 text-slate-800'}`}>
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <FloatingOrbs />
        <ParticleField isDark={isDark} />
      </div>

      <Layout
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isDark={isDark}
        onDarkToggle={() => setIsDark(!isDark)}
        user={user}
        onNavigate={setActiveTab}
      >
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </Layout>

      {/* Global Elements */}
      <PopupFAB onNavigate={setActiveTab} />

      {/* Onboarding Modal */}
      <AnimatePresence>
        {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}
      </AnimatePresence>
    </div>
  )
}

export default App
