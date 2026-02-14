import { motion, AnimatePresence } from 'framer-motion'
import {
    Home, Heart, Wind, CloudRain, Sparkles, BarChart3, MessageCircleHeart, Leaf, Menu, X, User, LogIn, MessageCircle, Zap
} from 'lucide-react'
import { useState } from 'react'
import DarkModeToggle from './DarkModeToggle'
import AmbientSounds from './AmbientSounds'

const iconMap = {
    Home, Heart, Wind, CloudRain, Sparkles, BarChart3, MessageCircleHeart, MessageCircle, Zap
}

// Unique colour accents for each nav tab
const tabColors = {
    home: { base: '#568456', hover: 'hover:text-sage-500', active: 'text-sage-600', bg: 'bg-sage-100/60', bgDark: 'bg-sage-800/30', glow: 'rgba(86,132,86,0.3)' },
    games: { base: '#f59e0b', hover: 'hover:text-amber-500', active: 'text-amber-600', bg: 'bg-amber-100/60', bgDark: 'bg-amber-900/30', glow: 'rgba(245,158,11,0.3)' },
    mood: { base: '#e11d48', hover: 'hover:text-rose-500', active: 'text-rose-600', bg: 'bg-rose-100/60', bgDark: 'bg-rose-900/30', glow: 'rgba(225,29,72,0.3)' },
    breathe: { base: '#0ea5e9', hover: 'hover:text-sky-500', active: 'text-sky-600', bg: 'bg-sky-100/60', bgDark: 'bg-sky-900/30', glow: 'rgba(14,165,233,0.3)' },
    release: { base: '#8b5cf6', hover: 'hover:text-lavender-500', active: 'text-lavender-600', bg: 'bg-lavender-100/60', bgDark: 'bg-lavender-900/30', glow: 'rgba(139,92,246,0.3)' },
    gratitude: { base: '#f59e0b', hover: 'hover:text-amber-500', active: 'text-amber-600', bg: 'bg-amber-100/60', bgDark: 'bg-amber-900/30', glow: 'rgba(245,158,11,0.3)' },
    chat: { base: '#06b6d4', hover: 'hover:text-cyan-500', active: 'text-cyan-600', bg: 'bg-cyan-100/60', bgDark: 'bg-cyan-900/30', glow: 'rgba(6,182,212,0.3)' },
    community: { base: '#6366f1', hover: 'hover:text-indigo-500', active: 'text-indigo-600', bg: 'bg-indigo-100/60', bgDark: 'bg-indigo-900/30', glow: 'rgba(99,102,241,0.3)' },
}

export default function Layout({ children, tabs, activeTab, onTabChange, isDark, onDarkToggle, user, onNavigate }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const handleNav = (tabId) => {
        onTabChange(tabId)
        setMobileMenuOpen(false)
    }

    return (
        <div className={`min-h-screen flex flex-col relative z-10 transition-colors duration-500 ${isDark ? 'text-slate-200' : ''}`}>

            {/* ===== TOP NAVIGATION BAR ===== */}
            <header className={`sticky top-0 z-50 backdrop-blur-2xl border-b transition-colors duration-500 ${isDark ? 'bg-slate-900/80 border-slate-700/50' : 'bg-white/60 border-sage-100/40'
                }`}>
                <div className="w-full px-8">
                    {/* Top row */}
                    <div className="flex items-center justify-between h-24">
                        {/* Logo */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleNav('home')}
                            className="flex items-center gap-4 cursor-pointer"
                        >
                            <motion.div
                                whileHover={{ rotate: 10 }}
                                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sage-400 to-lavender-400 flex items-center justify-center shadow-lg shadow-sage-300/30"
                            >
                                <Leaf className="w-8 h-8 text-white" />
                            </motion.div>
                            <span className="text-2xl font-bold gradient-text tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>Haven</span>
                        </motion.button>

                        {/* Right Side Group: Nav + Actions */}
                        <div className="flex items-center gap-8">
                            {/* Desktop Navigation */}
                            <nav className="hidden md:flex items-center gap-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                {tabs.map((tab) => {
                                    const Icon = iconMap[tab.icon]
                                    const isActive = activeTab === tab.id
                                    const colors = tabColors[tab.id] || tabColors.home
                                    return (
                                        <motion.button
                                            key={tab.id}
                                            onClick={() => handleNav(tab.id)}
                                            whileHover={{ y: -2, scale: 1.05 }}
                                            whileTap={{ scale: 0.92 }}
                                            className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer group"
                                            style={{
                                                color: isActive ? colors.base : undefined,
                                            }}
                                        >
                                            {/* Active pill background */}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="navPill"
                                                    className={`absolute inset-0 rounded-xl ${isDark ? colors.bgDark : colors.bg} shadow-sm`}
                                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                                />
                                            )}

                                            {/* Hover underline animation */}
                                            <motion.div
                                                className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full origin-left"
                                                style={{ background: colors.base }}
                                                initial={{ scaleX: 0 }}
                                                whileHover={{ scaleX: 1 }}
                                                transition={{ duration: 0.3 }}
                                            />

                                            {/* Hover glow */}
                                            <div
                                                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                                style={{ boxShadow: `0 0 15px ${colors.glow}` }}
                                            />

                                            <Icon
                                                className={`w-5 h-5 relative z-10 transition-colors duration-200 ${isActive ? '' : isDark ? 'text-slate-500 group-hover:text-slate-300' : 'text-slate-600 group-hover:text-slate-700'}`}
                                                style={isActive ? { color: colors.base } : undefined}
                                            />
                                            <span className={`relative z-10 text-sm font-semibold ${isActive ? '' : isDark ? 'text-slate-400 group-hover:text-slate-200' : 'text-slate-600 group-hover:text-slate-800'}`}>
                                                {tab.label}
                                            </span>
                                        </motion.button>
                                    )
                                })}
                            </nav>

                            {/* User Actions & Mobile Toggle */}
                            <div className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-700/50">
                                <AmbientSounds />
                                <DarkModeToggle isDark={isDark} onToggle={() => onDarkToggle()} />

                                {/* Profile Button */}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleNav('profile')}
                                    className="hidden md:flex items-center gap-3 pr-2 pl-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                                >
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-inner">
                                        {user?.name?.charAt(0).toUpperCase() || <User className="w-5 h-5" />}
                                    </div>
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 pr-2 max-w-[100px] truncate">
                                        {user?.name?.split(' ')[0] || 'Profile'}
                                    </span>
                                </motion.button>

                                {/* Mobile Menu Button */}
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="md:hidden p-2 rounded-xl text-slate-400 hover:text-slate-600 cursor-pointer"
                                >
                                    {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile dropdown menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`md:hidden border-t ${isDark ? 'border-slate-700/50' : 'border-sage-100/40'}`}
                        >
                            <div className="max-w-6xl mx-auto px-4 py-3 grid grid-cols-2 gap-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                {tabs.map((tab) => {
                                    const Icon = iconMap[tab.icon]
                                    const isActive = activeTab === tab.id
                                    const colors = tabColors[tab.id] || tabColors.home
                                    return (
                                        <motion.button
                                            key={tab.id}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleNav(tab.id)}
                                            className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                                            style={{
                                                backgroundColor: isActive
                                                    ? (isDark ? `${colors.base}20` : `${colors.base}15`)
                                                    : undefined,
                                                color: isActive ? colors.base : (isDark ? '#94a3b8' : '#64748b'),
                                            }}
                                        >
                                            <Icon className="w-4 h-4" />
                                            {tab.label}
                                        </motion.button>
                                    )
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 pb-8">
                {children}
            </main>

            {/* Footer */}
            <footer className={`border-t py-6 text-center transition-colors duration-500 ${isDark ? 'border-slate-800 bg-slate-900/50' : 'border-sage-100/30 bg-white/30'
                }`}>
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-sage-400 to-lavender-400 flex items-center justify-center">
                            <Leaf className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="text-sm font-semibold gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>Haven</span>
                    </div>
                    <p className="text-xs text-slate-400">
                        A safe space for emotional well-being · Privacy-first · No data collected
                    </p>
                    <p className="text-[10px] text-slate-300 mt-1">
                        Made with 💜 for a kinder digital world
                    </p>
                </div>
            </footer>
        </div>
    )
}
