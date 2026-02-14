import { motion } from 'framer-motion'
import { Heart, Wind, Sparkles, CloudRain, Shield, BarChart3, MessageCircleHeart, ArrowRight, Leaf, Star, MessageCircle } from 'lucide-react'
import DailyAffirmation from './DailyAffirmation'
import Rotating3DShape from './Rotating3DShape'
import TiltCard from './TiltCard'

const features = [
    {
        icon: Heart,
        label: 'Mood Check-in',
        desc: 'Express how you truly feel right now — track patterns over time',
        tab: 'mood',
        gradient: 'from-rose-500 via-pink-500 to-fuchsia-500',
        bg: 'from-rose-50 via-pink-50 to-fuchsia-50',
        shadow: 'shadow-rose-200/50',
        accent: 'text-rose-500',
        emoji: '💗',
        users: '2.4k check-ins',
        border: 'border-rose-200/50',
    },
    {
        icon: Wind,
        label: 'Breathing',
        desc: 'Guided 4-7-8 and box breathing to calm anxiety instantly',
        tab: 'breathe',
        gradient: 'from-sky-500 via-blue-500 to-indigo-500',
        bg: 'from-sky-50 via-blue-50 to-indigo-50',
        shadow: 'shadow-sky-200/50',
        accent: 'text-sky-500',
        emoji: '🌬️',
        users: '1.8k sessions',
        border: 'border-sky-200/50',
    },
    {
        icon: CloudRain,
        label: 'Thought Release',
        desc: 'Write your worries down and watch them dissolve into nothing',
        tab: 'release',
        gradient: 'from-violet-500 via-purple-500 to-indigo-600',
        bg: 'from-violet-50 via-purple-50 to-indigo-50',
        shadow: 'shadow-violet-200/50',
        accent: 'text-violet-500',
        emoji: '🌧️',
        users: '960 releases',
        border: 'border-violet-200/50',
    },
    {
        icon: Sparkles,
        label: 'Gratitude Jar',
        desc: 'Collect golden moments that spark joy and appreciation',
        tab: 'gratitude',
        gradient: 'from-amber-500 via-yellow-500 to-orange-500',
        bg: 'from-amber-50 via-yellow-50 to-orange-50',
        shadow: 'shadow-amber-200/50',
        accent: 'text-amber-500',
        emoji: '✨',
        users: '3.1k notes',
        border: 'border-amber-200/50',
    },
    {
        icon: MessageCircleHeart,
        label: 'Safe Space',
        desc: 'A compassionate AI companion who truly listens without judgment',
        tab: 'chat',
        gradient: 'from-teal-500 via-cyan-500 to-blue-500',
        bg: 'from-teal-50 via-cyan-50 to-blue-50',
        shadow: 'shadow-teal-200/50',
        accent: 'text-teal-500',
        emoji: '💬',
        users: '5.6k chats',
        border: 'border-teal-200/50',
    },
    {
        icon: MessageCircle,
        label: 'Community',
        desc: 'Share your feelings anonymously and support others',
        tab: 'community',
        gradient: 'from-indigo-500 via-purple-500 to-fuchsia-500',
        bg: 'from-indigo-50 via-purple-50 to-fuchsia-50',
        shadow: 'shadow-indigo-200/50',
        accent: 'text-indigo-500',
        emoji: '🤗',
        users: 'New',
        border: 'border-indigo-200/50',
    },
]


const stats = [
    { label: 'No Data Collected', icon: Shield, value: '100%', sub: 'Privacy' },
    { label: 'Always Free', icon: Star, value: '₹0', sub: 'Forever' },
    { label: 'No Login', icon: Leaf, value: 'Zero', sub: 'Barriers' },
]

const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const item = {
    hidden: { opacity: 0, y: 30, rotateX: -10 },
    show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
}

// Floating animation
const floatingAnimation = {
    animate: {
        y: [0, -12, 0],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut'
        }
    }
}

// Shimmer effect animation
const shimmer = {
    animate: {
        backgroundPosition: ['200% 0%', '-200% 0%'],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: 'linear'
        }
    }
}

// Bounce animation
const bounce = {
    animate: {
        y: [0, -8, 0],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut'
        }
    }
}

// Pulse scale animation
const pulseScale = {
    animate: {
        scale: [1, 1.05, 1],
        transition: {
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut'
        }
    }
}

// Glow animation
const glowAnimation = {
    animate: {
        boxShadow: [
            '0 0 20px rgba(168, 160, 140, 0.3)',
            '0 0 40px rgba(168, 160, 140, 0.6)',
            '0 0 20px rgba(168, 160, 140, 0.3)'
        ],
        transition: {
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut'
        }
    }
}

export default function HeroSection({ onNavigate, user }) {
    const getGreeting = () => {
        const hour = new Date().getHours()
        if (hour < 12) return 'Good Morning'
        if (hour < 18) return 'Good Afternoon'
        return 'Good Evening'
    }

    const greetings = [
        'How are you doing today?',
        'Ready for some wellness?',
        'Let\'s take care of you',
        'How are you feeling?',
        'Welcome back! 💙'
    ]

    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)]

    return (
        <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-10"
        >
            {/* === PERSONALIZED GREETING (if logged in) === */}
            {user && (
                <motion.div
                    initial={{ opacity: 0, y: -30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
                    whileInView={{ ...floatingAnimation.animate }}
                    viewport={{ once: false }}
                    className="relative rounded-3xl overflow-hidden"
                >
                    {/* Gradient background with blur effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-sage-400/20 via-lavender-400/20 to-amber-400/20 backdrop-blur-xl" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10" />

                    {/* Animated background shapes */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-sage-300/30 to-lavender-300/30 rounded-full blur-2xl"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                        className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-lavender-300/30 to-amber-300/30 rounded-full blur-2xl"
                    />

                    <div className="relative z-10 p-8 sm:p-12">
                        <div className="max-w-2xl">
                            {/* Greeting with 3D effect */}
                            <motion.div
                                initial={{ opacity: 0, rotateX: -20 }}
                                animate={{ opacity: 1, rotateX: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
                            >
                                <p className="text-sm font-semibold text-sage-600 uppercase tracking-widest mb-2">
                                    {getGreeting()} 👋
                                </p>
                            </motion.div>

                            {/* User name with animated gradient */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                                    <span className="text-slate-800">{user.name}! </span>
                                    <motion.span
                                        animate={{
                                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                            opacity: [1, 0.8, 1]
                                        }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="inline-block bg-gradient-to-r from-sage-500 via-lavender-500 to-amber-500 text-transparent bg-clip-text"
                                        style={{ backgroundSize: '200% 200%' }}
                                    >
                                        {randomGreeting}
                                    </motion.span>
                                </h2>
                            </motion.div>

                            {/* Quick stats */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="flex flex-wrap gap-4 mt-6"
                            >
                                <motion.div 
                                    variants={pulseScale}
                                    animate="animate"
                                    className="px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-white/60 shadow-sm hover:shadow-lg transition-all"
                                >
                                    <p className="text-xs text-slate-600 font-semibold">Your Level</p>
                                    <p className="text-2xl font-bold text-sage-600 mt-1">
                                        {(() => {
                                            const getPointsForLevel = (level) => level * level * 50
                                            let level = 1
                                            let cumulativePoints = 0
                                            const totalPoints = user.points || 0
                                            while (cumulativePoints + getPointsForLevel(level) <= totalPoints) {
                                                cumulativePoints += getPointsForLevel(level)
                                                level++
                                            }
                                            return level
                                        })()}
                                    </p>
                                </motion.div>
                                <motion.div 
                                    variants={pulseScale}
                                    animate="animate"
                                    transition={{ delay: 0.1 }}
                                    className="px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-white/60 shadow-sm hover:shadow-lg transition-all"
                                >
                                    <p className="text-xs text-slate-600 font-semibold">Total Points</p>
                                    <p className="text-2xl font-bold text-amber-600 mt-1">{user.points || 0}</p>
                                </motion.div>
                                <motion.div 
                                    variants={pulseScale}
                                    animate="animate"
                                    transition={{ delay: 0.2 }}
                                    className="px-4 py-2 rounded-xl bg-white/70 backdrop-blur-sm border border-white/60 shadow-sm hover:shadow-lg transition-all"
                                >
                                    <p className="text-xs text-slate-600 font-semibold">Status</p>
                                    <motion.p
                                        animate={{ opacity: [1, 0.6, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="text-2xl font-bold text-emerald-600 mt-1"
                                    >
                                        ✨ Active
                                    </motion.p>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* === HERO BANNER === */}
            <div className="relative pt-6 pb-8">
                {/* Background decoration */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-72 h-72 bg-sage-200/30 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-lavender-200/30 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    {/* Text side */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <motion.div 
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-sage-100/80 to-lavender-100/80 text-sage-700 text-xs font-medium mb-6 shadow-sm"
                                animate={{ opacity: [1, 0.8, 1] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <Shield className="w-3.5 h-3.5" />
                                Privacy-first · No login · Free forever
                            </motion.div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4"
                        >
                            <motion.span 
                                className="text-slate-800 inline-block"
                                animate={{ y: [0, -4, 0] }}
                                transition={{ duration: 2.5, repeat: Infinity }}
                            >
                                Your emotions
                            </motion.span>
                            <br />
                            <span className="text-slate-800">deserve a </span>
                            <motion.span
                                animate={{
                                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                    opacity: [1, 0.8, 1]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="inline-block bg-gradient-to-r from-sage-500 via-lavender-500 to-amber-500 text-transparent bg-clip-text"
                                style={{ backgroundSize: '200% 200%' }}
                            >
                                safe place
                            </motion.span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className="text-slate-700 text-base max-w-lg leading-relaxed mb-8 font-medium"
                        >
                            <motion.span
                                animate={{ opacity: [1, 0.7, 1] }}
                                transition={{ duration: 3.5, repeat: Infinity }}
                            >
                                Breathe, reflect, release, and grow — in a judgment-free digital sanctuary designed for your emotional well-being.
                            </motion.span>
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.35 }}
                            className="flex flex-wrap gap-3 justify-center lg:justify-start"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => onNavigate('mood')}
                                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sage-500 to-sage-600 text-white font-medium shadow-xl shadow-sage-300/40 cursor-pointer relative overflow-hidden group"
                            >
                                <motion.div 
                                    className="absolute inset-0 bg-white/20"
                                    animate={{ x: ['-100%', '100%'] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                <Heart className="w-4 h-4 relative z-10" />
                                <span className="relative z-10">Start Check-in</span>
                                <motion.div
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="relative z-10"
                                >
                                    <ArrowRight className="w-4 h-4" />
                                </motion.div>
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => onNavigate('profile')}
                                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
                            >
                                <MessageCircleHeart className="w-4 h-4" />
                                Stay Connected
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => onNavigate('breathe')}
                                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl glass text-slate-600 font-medium shadow-lg cursor-pointer hover:shadow-xl transition-shadow relative overflow-hidden group"
                            >
                                <motion.div 
                                    className="absolute inset-0 bg-gradient-to-r from-sky-300/0 via-sky-300/30 to-sky-300/0"
                                    animate={{ x: ['-100%', '100%'] }}
                                    transition={{ duration: 2.5, repeat: Infinity }}
                                />
                                <Wind className="w-4 h-4 relative z-10" />
                                <span className="relative z-10">Try Breathing</span>
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* 3D Shape side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        whileInView={{ ...floatingAnimation.animate }}
                        viewport={{ once: false }}
                        className="flex-shrink-0"
                    >
                        <Rotating3DShape />
                    </motion.div>
                </div>
            </div>

            {/* === TRUST STATS === */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-3 gap-3 max-w-lg mx-auto"
            >
                {stats.map((s, i) => (
                    <motion.div
                        key={i}
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                    >
                        <TiltCard intensity={8}>
                            <div className="glass rounded-2xl p-4 text-center shadow-md cursor-default h-full hover:shadow-lg transition-shadow">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <s.icon className="w-5 h-5 mx-auto mb-2 text-sage-500" />
                                </motion.div>
                                <p className="text-xl font-bold text-slate-700">{s.value}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">{s.sub}</p>
                            </div>
                        </TiltCard>
                    </motion.div>
                ))}
            </motion.div>

            {/* === DAILY AFFIRMATION === */}
            <DailyAffirmation />

            {/* === FEATURE CARDS === */}
            <div>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 text-center"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                    ✦ Explore Your Tools ✦
                </motion.p>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                    style={{ perspective: '1200px' }}
                >
                    {features.map((f) => (
                        <motion.div key={f.tab} variants={item}>
                            <TiltCard intensity={10}>
                                <motion.button
                                    whileHover={{ y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => onNavigate(f.tab)}
                                    className={`
                    relative group w-full p-5 rounded-2xl bg-gradient-to-br ${f.bg}
                    backdrop-blur border ${f.border} shadow-lg hover:shadow-2xl
                    transition-all text-left cursor-pointer overflow-hidden h-full
                  `}
                                >
                                    {/* Shimmer effect overlay */}
                                    <motion.div 
                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100"
                                        animate={{ x: ['-100%', '100%'] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                    />

                                    {/* Hover glow */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                    {/* Emoji badge with floating animation */}
                                    <motion.div 
                                        className="absolute top-3 right-3 text-lg opacity-40 group-hover:opacity-80 group-hover:scale-125 transition-all duration-300"
                                        animate={{ y: [0, -4, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                    >
                                        {f.emoji}
                                    </motion.div>

                                    {/* Icon with glow */}
                                    <motion.div 
                                        className={`relative z-10 w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-4 shadow-lg ${f.shadow} group-hover:shadow-xl transition-all duration-300`}
                                        whileHover={{ scale: 1.15, rotate: 5 }}
                                    >
                                        <f.icon className="w-6 h-6 text-white" />
                                    </motion.div>

                                    <h3 className="relative z-10 font-semibold text-slate-700 text-xs mb-1.5" style={{ fontFamily: 'Outfit, sans-serif' }}>{f.label}</h3>
                                    <p className="relative z-10 text-xs text-slate-400 leading-relaxed mb-3">{f.desc}</p>

                                    {/* Users count + CTA with animation */}
                                    <div className="relative z-10 flex items-center justify-between">
                                        <span className="text-[10px] text-slate-300 font-medium">{f.users}</span>
                                        <motion.div 
                                            className={`flex items-center gap-1 ${f.accent} text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                            whileHover={{ x: 4 }}
                                        >
                                            <span>Explore</span>
                                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                        </motion.div>
                                    </div>
                                </motion.button>
                            </TiltCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* === BOTTOM SECTION === */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center py-6 space-y-4"
            >
                <motion.div 
                    className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl glass shadow-md hover:shadow-xl transition-shadow"
                    whileHover={{ scale: 1.05 }}
                >
                    <div className="flex -space-x-2">
                        <motion.div 
                            className="w-7 h-7 rounded-full bg-gradient-to-br from-sage-300 to-sage-400 border-2 border-white flex items-center justify-center text-xs"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            🌿
                        </motion.div>
                        <motion.div 
                            className="w-7 h-7 rounded-full bg-gradient-to-br from-lavender-300 to-lavender-400 border-2 border-white flex items-center justify-center text-xs"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
                        >
                            💜
                        </motion.div>
                        <motion.div 
                            className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-300 to-amber-400 border-2 border-white flex items-center justify-center text-xs"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                        >
                            ✨
                        </motion.div>
                    </div>
                    <motion.p 
                        className="text-xs text-slate-500"
                        animate={{ opacity: [1, 0.8, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                    >
                        Designed with <Heart className="w-3 h-3 inline text-rose-400" /> for emotional well-being
                    </motion.p>
                </motion.div>

                <motion.p 
                    className="text-sm text-slate-400 italic max-w-md mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    "You don't have to be positive all the time. It's perfectly okay to feel sad, angry, annoyed, frustrated, scared, or anxious."
                </motion.p>

                <motion.div 
                    className="flex items-center justify-center gap-2 text-[10px] text-slate-300"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    <Shield className="w-3 h-3" />
                    <span>All data stays on your device · End-to-end private · Zero tracking</span>
                </motion.div>
            </motion.div>
        </motion.div>
    )
}
