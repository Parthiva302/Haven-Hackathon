import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wind, Zap, Heart, Brain, Sparkles, Play, Pause, RotateCcw, ArrowLeft, Star, Lightbulb, Gamepad2, Droplets, Eye } from 'lucide-react'

// Game configurations
const games = [
    {
        id: 'breathing-478',
        icon: Wind,
        title: '4-7-8 Relaxing',
        desc: 'Deep relaxation breathing pattern',
        color: 'from-sky-400 to-cyan-500',
        badge: 'Relaxation',
        points: 15,
        difficulty: 'Medium',
        duration: '3-5 min',
        type: 'breathing',
        patterns: [
            { name: '4-7-8 Relaxing', inhale: 4, hold: 7, exhale: 8, color: 'from-sky-400 to-cyan-500' },
        ]
    },
    {
        id: 'breathing-box',
        icon: Wind,
        title: 'Box Breathing',
        desc: 'Perfect for focus & balance',
        color: 'from-lavender-400 to-indigo-500',
        badge: 'Focus',
        points: 12,
        difficulty: 'Easy',
        duration: '2-4 min',
        type: 'breathing',
        patterns: [
            { name: 'Box Breathing', inhale: 4, hold: 4, exhale: 4, holdAfter: 4, color: 'from-lavender-400 to-indigo-500' },
        ]
    },
    {
        id: 'breathing-calm',
        icon: Wind,
        title: 'Simple Calm',
        desc: 'Quick & soothing breath work',
        color: 'from-sage-400 to-emerald-500',
        badge: 'Quick',
        points: 10,
        difficulty: 'Easy',
        duration: '1-3 min',
        type: 'breathing',
        patterns: [
            { name: 'Simple Calm', inhale: 4, hold: 2, exhale: 6, color: 'from-sage-400 to-emerald-500' },
        ]
    },
    {
        id: 'meditation-quick',
        icon: Brain,
        title: '5-Min Mindfulness',
        desc: 'Quick mental clarity & peace',
        color: 'from-amber-400 to-orange-500',
        badge: 'Mindfulness',
        points: 20,
        difficulty: 'Easy',
        duration: '5 min',
        type: 'meditation',
    },
    {
        id: 'stress-relief',
        icon: Heart,
        title: 'Stress Release',
        desc: 'Progressive muscle relaxation',
        color: 'from-rose-400 to-pink-500',
        badge: 'Relief',
        points: 25,
        difficulty: 'Medium',
        duration: '4-6 min',
        type: 'stress-relief',
    },
    {
        id: 'focus-game',
        icon: Lightbulb,
        title: 'Memory Focus',
        desc: 'Train your mental focus & concentration',
        color: 'from-purple-400 to-violet-500',
        badge: 'Focus',
        points: 30,
        difficulty: 'Hard',
        duration: '3-5 min',
        type: 'memory-game',
    },
    {
        id: 'stress-color-calm',
        icon: Eye,
        title: 'Color Calm',
        desc: 'Soothing color meditation for stress relief',
        color: 'from-teal-400 to-cyan-500',
        badge: 'Relaxation',
        points: 18,
        difficulty: 'Easy',
        duration: '3-4 min',
        type: 'color-meditation',
    },
    {
        id: 'anxiety-grounding',
        icon: Droplets,
        title: '5-4-3-2-1 Grounding',
        desc: 'Sensory grounding technique for anxiety',
        color: 'from-indigo-400 to-purple-500',
        badge: 'Grounding',
        points: 20,
        difficulty: 'Easy',
        duration: '5-7 min',
        type: 'grounding',
    },
    {
        id: 'zen-puzzle',
        icon: Gamepad2,
        title: 'Zen Puzzle',
        desc: 'Relaxing tile-matching for focus',
        color: 'from-lime-400 to-emerald-500',
        badge: 'Game',
        points: 25,
        difficulty: 'Medium',
        duration: '5-10 min',
        type: 'puzzle-game',
    },
    {
        id: 'body-scan',
        icon: Zap,
        title: 'Body Scan',
        desc: 'Deep relaxation through body awareness',
        color: 'from-yellow-400 to-amber-500',
        badge: 'Mindfulness',
        points: 35,
        difficulty: 'Medium',
        duration: '10-12 min',
        type: 'body-scan',
    },
    {
        id: 'positive-affirmation',
        icon: Sparkles,
        title: 'Daily Affirmation',
        desc: 'Mental wellness boost with positive thoughts',
        color: 'from-pink-400 to-rose-500',
        badge: 'Mental',
        points: 15,
        difficulty: 'Easy',
        duration: '2-3 min',
        type: 'affirmation',
    },
    {
        id: 'deep-focus',
        icon: Brain,
        title: 'Deep Focus Session',
        desc: 'Pomodoro-style focus with gentle reminders',
        color: 'from-blue-400 to-indigo-500',
        badge: 'Productivity',
        points: 40,
        difficulty: 'Hard',
        duration: '25 min',
        type: 'focus-timer',
    },
]

// Breathing Exercise Component
function BreathingGame({ game, onAddPoints, onBack, patterns }) {
    const [selectedPattern, setSelectedPattern] = useState(0)
    const [isActive, setIsActive] = useState(false)
    const [phase, setPhase] = useState('ready')
    const [timer, setTimer] = useState(0)
    const [cycles, setCycles] = useState(0)
    const [hasAwarded, setHasAwarded] = useState(false)
    const intervalRef = useRef(null)

    const pattern = patterns[selectedPattern]

    const startBreathing = () => {
        setIsActive(true)
        setCycles(0)
        setHasAwarded(false)
        runCycle()
    }

    const runCycle = () => {
        const p = patterns[selectedPattern]
        let phases = [
            { name: 'Breathe In', duration: p.inhale },
            { name: 'Hold', duration: p.hold },
            { name: 'Breathe Out', duration: p.exhale },
        ]
        if (p.holdAfter) {
            phases.push({ name: 'Hold', duration: p.holdAfter })
        }

        let phaseIdx = 0
        let count = phases[0].duration

        setPhase(phases[0].name)
        setTimer(count)

        if (intervalRef.current) clearInterval(intervalRef.current)

        intervalRef.current = setInterval(() => {
            count--
            if (count <= 0) {
                phaseIdx++
                if (phaseIdx >= phases.length) {
                    phaseIdx = 0
                    setCycles(c => c + 1)
                }
                count = phases[phaseIdx].duration
                setPhase(phases[phaseIdx].name)
            }
            setTimer(count)
        }, 1000)
    }

    const stopBreathing = () => {
        setIsActive(false)
        setPhase('ready')
        setTimer(0)
        if (intervalRef.current) clearInterval(intervalRef.current)
        
        if (cycles > 0 && !hasAwarded && onAddPoints) {
            const points = cycles * (game.points / 3)
            onAddPoints(Math.round(points), `${game.title}: ${cycles} cycle${cycles > 1 ? 's' : ''} completed`)
            setHasAwarded(true)
        }
    }

    const getCircleScale = () => {
        if (phase === 'Breathe In') return 1.4
        if (phase === 'Breathe Out') return 0.8
        return 1.1
    }

    const getPhaseColor = () => {
        if (phase === 'Breathe In') return 'text-sky-500'
        if (phase === 'Hold') return 'text-lavender-500'
        if (phase === 'Breathe Out') return 'text-sage-500'
        return 'text-slate-400'
    }

    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current)
        }
    }, [])

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center gap-4">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onBack}
                    className="p-2 rounded-full bg-white/60 hover:bg-white shadow-sm cursor-pointer"
                >
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </motion.button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">{game.title}</h2>
                    <p className="text-sm text-slate-600">{game.desc}</p>
                </div>
            </div>

            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100/60 text-sky-600 text-xs font-bold mb-3">
                    <Wind className="w-3.5 h-3.5" />
                    {game.badge}
                </div>
            </div>

            {/* Breathing Circle */}
            <div className="flex flex-col items-center gap-6 py-4">
                <div className="relative w-56 h-56 flex items-center justify-center">
                    {/* Outer glow */}
                    <motion.div
                        animate={{
                            scale: isActive ? getCircleScale() : 1,
                            opacity: isActive ? [0.3, 0.6, 0.3] : 0.2,
                        }}
                        transition={{
                            scale: { duration: phase === 'Breathe In' ? pattern.inhale : phase === 'Breathe Out' ? pattern.exhale : 0.3, ease: 'easeInOut' },
                            opacity: { duration: 2, repeat: Infinity }
                        }}
                        className={`absolute inset-0 rounded-full bg-gradient-to-br ${pattern.color} opacity-20 blur-xl`}
                    />

                    {/* Main circle */}
                    <motion.div
                        animate={{
                            scale: isActive ? getCircleScale() : 1,
                        }}
                        transition={{
                            duration: phase === 'Breathe In' ? pattern.inhale : phase === 'Breathe Out' ? pattern.exhale : 0.3,
                            ease: 'easeInOut',
                        }}
                        className={`w-44 h-44 rounded-full bg-gradient-to-br ${pattern.color} flex items-center justify-center shadow-2xl`}
                    >
                        <div className="text-center text-white">
                            {isActive ? (
                                <>
                                    <p className="text-3xl font-bold">{timer}</p>
                                    <p className="text-sm font-medium opacity-90 mt-1">{phase}</p>
                                </>
                            ) : (
                                <>
                                    <Wind className="w-8 h-8 mx-auto mb-2 opacity-80" />
                                    <p className="text-sm font-medium opacity-90">Ready</p>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-4">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={isActive ? stopBreathing : startBreathing}
                        className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white shadow-lg transition-all cursor-pointer bg-gradient-to-r ${pattern.color}`}
                    >
                        {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        {isActive ? 'Pause' : 'Start'}
                    </motion.button>

                    {isActive && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={stopBreathing}
                            className="p-3 rounded-2xl bg-white/80 text-slate-400 hover:text-slate-600 shadow-md cursor-pointer"
                        >
                            <RotateCcw className="w-5 h-5" />
                        </motion.button>
                    )}
                </div>

                {/* Cycle Counter */}
                {cycles > 0 && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`text-sm font-bold ${getPhaseColor()}`}
                    >
                        {cycles} cycle{cycles !== 1 ? 's' : ''} completed 🌿
                    </motion.p>
                )}
            </div>

            {/* Info */}
            <div className="max-w-sm mx-auto bg-white/50 rounded-2xl p-4 text-center">
                <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                    <strong>Pattern:</strong> Inhale {pattern.inhale}s → Hold {pattern.hold}s → Exhale {pattern.exhale}s
                    {pattern.holdAfter && ` → Hold ${pattern.holdAfter}s`}
                </p>
            </div>
        </motion.div>
    )
}

// Meditation Game Component
function MeditationGame({ game, onAddPoints, onBack }) {
    const [isActive, setIsActive] = useState(false)
    const [timer, setTimer] = useState(300) // 5 minutes
    const [displayTimer, setDisplayTimer] = useState('5:00')
    const [hasAwarded, setHasAwarded] = useState(false)
    const intervalRef = useRef(null)

    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current)
        }
    }, [])

    const startMeditation = () => {
        setIsActive(true)
        setTimer(300)
        setHasAwarded(false)

        if (intervalRef.current) clearInterval(intervalRef.current)

        intervalRef.current = setInterval(() => {
            setTimer(t => {
                const newTime = t - 1
                const mins = Math.floor(newTime / 60)
                const secs = newTime % 60
                setDisplayTimer(`${mins}:${String(secs).padStart(2, '0')}`)

                if (newTime <= 0) {
                    clearInterval(intervalRef.current)
                    setIsActive(false)
                    if (!hasAwarded && onAddPoints) {
                        onAddPoints(game.points, `${game.title} - Meditation completed`)
                        setHasAwarded(true)
                    }
                }
                return newTime
            })
        }, 1000)
    }

    const stopMeditation = () => {
        setIsActive(false)
        if (intervalRef.current) clearInterval(intervalRef.current)
        if (timer < 300 && !hasAwarded && onAddPoints) {
            const timeSpent = 300 - timer
            const points = Math.round((timeSpent / 300) * game.points)
            onAddPoints(points, `${game.title} - ${Math.floor(timeSpent / 60)}m completed`)
            setHasAwarded(true)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center gap-4">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onBack}
                    className="p-2 rounded-full bg-white/60 hover:bg-white shadow-sm cursor-pointer"
                >
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </motion.button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">{game.title}</h2>
                    <p className="text-sm text-slate-600">{game.desc}</p>
                </div>
            </div>

            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/60 text-amber-600 text-xs font-bold mb-3">
                    <Brain className="w-3.5 h-3.5" />
                    {game.badge}
                </div>
            </div>

            {/* Timer */}
            <div className="flex flex-col items-center gap-6 py-8">
                <motion.div
                    animate={{ scale: isActive ? [1, 1.05, 1] : 1 }}
                    transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
                    className="relative w-64 h-64 flex items-center justify-center"
                >
                    <motion.div
                        animate={{
                            opacity: isActive ? [0.4, 0.8, 0.4] : 0.2,
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 blur-2xl"
                    />
                    <div className="relative w-56 h-56 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-2xl">
                        <div className="text-center text-white">
                            <p className="text-6xl font-bold">{displayTimer}</p>
                            <p className="text-sm mt-2 opacity-90">Focus on your breath</p>
                        </div>
                    </div>
                </motion.div>

                {/* Controls */}
                <div className="flex items-center gap-4">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={isActive ? stopMeditation : startMeditation}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white shadow-lg bg-gradient-to-r from-amber-400 to-orange-500 cursor-pointer"
                    >
                        {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        {isActive ? 'Pause' : 'Start'}
                    </motion.button>
                </div>

                {/* Points */}
                <div className="text-center">
                    <p className="text-sm text-slate-600">Earn up to <span className="font-bold text-amber-600">{game.points} points</span> for completing this session</p>
                </div>
            </div>
        </motion.div>
    )
}

// Stress Relief Game Component
function StressReliefGame({ game, onAddPoints, onBack }) {
    const [currentStep, setCurrentStep] = useState(0)
    const [isActive, setIsActive] = useState(false)
    const [hasAwarded, setHasAwarded] = useState(false)
    const [completed, setCompleted] = useState(false)

    const steps = [
        { name: 'Shoulders', instruction: 'Tense your shoulders for 5 seconds', duration: 5 },
        { name: 'Arms', instruction: 'Tense your arms for 5 seconds', duration: 5 },
        { name: 'Chest', instruction: 'Tense your chest for 5 seconds', duration: 5 },
        { name: 'Legs', instruction: 'Tense your legs for 5 seconds', duration: 5 },
        { name: 'Whole Body', instruction: 'Relax all muscles completely', duration: 3 },
    ]

    const startRelief = () => {
        setIsActive(true)
        setCurrentStep(0)
        setCompleted(false)
        setHasAwarded(false)
        runStep(0)
    }

    const runStep = (stepIdx) => {
        if (stepIdx >= steps.length) {
            setIsActive(false)
            setCompleted(true)
            if (!hasAwarded && onAddPoints) {
                onAddPoints(game.points, `${game.title} - All steps completed`)
                setHasAwarded(true)
            }
            return
        }

        setCurrentStep(stepIdx)
        const stepDuration = steps[stepIdx].duration * 1000

        setTimeout(() => {
            runStep(stepIdx + 1)
        }, stepDuration)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center gap-4">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onBack}
                    className="p-2 rounded-full bg-white/60 hover:bg-white shadow-sm cursor-pointer"
                >
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </motion.button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">{game.title}</h2>
                    <p className="text-sm text-slate-600">{game.desc}</p>
                </div>
            </div>

            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/60 text-rose-600 text-xs font-bold mb-3">
                    <Heart className="w-3.5 h-3.5" />
                    {game.badge}
                </div>
            </div>

            {/* Current Step */}
            <div className="flex flex-col items-center gap-8 py-8">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-full max-w-sm"
                >
                    <div className="rounded-3xl bg-gradient-to-br from-rose-400 to-pink-500 p-8 text-center text-white shadow-2xl">
                        <p className="text-5xl font-bold mb-4">{steps[currentStep].name}</p>
                        <p className="text-lg opacity-90">{steps[currentStep].instruction}</p>
                    </div>
                </motion.div>

                {/* Progress Steps */}
                <div className="flex gap-2 justify-center flex-wrap max-w-sm">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.name}
                            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                                i <= currentStep
                                    ? 'bg-rose-500 text-white shadow-lg'
                                    : 'bg-slate-200 text-slate-600'
                            }`}
                        >
                            {i + 1}
                        </motion.div>
                    ))}
                </div>

                {/* Controls */}
                {!isActive && !completed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startRelief}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white shadow-lg bg-gradient-to-r from-rose-400 to-pink-500 cursor-pointer"
                    >
                        <Play className="w-5 h-5" />
                        Start Relief Session
                    </motion.button>
                )}

                {completed && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                    >
                        <p className="text-2xl font-bold text-rose-600 mb-2">🎉 Perfect!</p>
                        <p className="text-sm text-slate-600">You earned <span className="font-bold text-rose-600">{game.points} points</span></p>
                    </motion.div>
                )}
            </div>
        </motion.div>
    )
}

// Main Component
// Memory Game Component
function MemoryGame({ game, onAddPoints, onBack }) {
    const [cards, setCards] = useState([])
    const [flipped, setFlipped] = useState([])
    const [matched, setMatched] = useState([])
    const [hasAwarded, setHasAwarded] = useState(false)

    useEffect(() => {
        const initCards = Array.from({ length: 8 }, (_, i) => ({ id: i, pair: Math.floor(i / 2) })).sort(() => Math.random() - 0.5)
        setCards(initCards)
    }, [])

    useEffect(() => {
        if (matched.length === 8 && !hasAwarded && onAddPoints) {
            onAddPoints(game.points, `${game.title} - All cards matched!`)
            setHasAwarded(true)
        }
    }, [matched.length])

    const toggleFlip = (id) => {
        if (flipped.length < 2 && !flipped.includes(id) && !matched.includes(id)) {
            const newFlipped = [...flipped, id]
            setFlipped(newFlipped)

            if (newFlipped.length === 2) {
                setTimeout(() => {
                    if (cards[newFlipped[0]].pair === cards[newFlipped[1]].pair) {
                        setMatched([...matched, ...newFlipped])
                    }
                    setFlipped([])
                }, 600)
            }
        }
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="flex items-center gap-4">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onBack} className="p-2 rounded-full bg-white/60 hover:bg-white shadow-sm cursor-pointer">
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </motion.button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">{game.title}</h2>
                    <p className="text-sm text-slate-600">{game.desc}</p>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto py-8">
                {cards.map((card) => (
                    <motion.button
                        key={card.id}
                        onClick={() => toggleFlip(card.id)}
                        className={`aspect-square rounded-xl font-bold text-2xl transition-all cursor-pointer ${
                            flipped.includes(card.id) || matched.includes(card.id)
                                ? 'bg-gradient-to-br from-purple-400 to-violet-500 text-white'
                                : 'bg-slate-300 text-slate-500'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {flipped.includes(card.id) || matched.includes(card.id) ? '★' : '?'}
                    </motion.button>
                ))}
            </div>

            <div className="text-center text-sm text-slate-600">
                Matched: <span className="font-bold text-purple-600">{matched.length}/8</span> | Points: <span className="font-bold text-amber-600">{game.points}</span>
            </div>
        </motion.div>
    )
}

// Color Calm Game Component
function ColorCalmGame({ game, onAddPoints, onBack }) {
    const colors = ['from-red-400', 'from-blue-400', 'from-green-400', 'from-yellow-400', 'from-pink-400', 'from-purple-400']
    const [currentColor, setCurrentColor] = useState(0)
    const [timer, setTimer] = useState(180)
    const [isActive, setIsActive] = useState(false)
    const [hasAwarded, setHasAwarded] = useState(false)
    const intervalRef = useRef(null)

    useEffect(() => {
        return () => clearInterval(intervalRef.current)
    }, [])

    const startGame = () => {
        setIsActive(true)
        intervalRef.current = setInterval(() => {
            setTimer((t) => {
                if (t <= 1) {
                    clearInterval(intervalRef.current)
                    setIsActive(false)
                    if (!hasAwarded && onAddPoints) {
                        onAddPoints(game.points, `${game.title} - Completed`)
                        setHasAwarded(true)
                    }
                    return 0
                }
                return t - 1
            })
            setCurrentColor((c) => (c + 1) % colors.length)
        }, 1500)
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="flex items-center gap-4">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onBack} className="p-2 rounded-full bg-white/60 hover:bg-white shadow-sm cursor-pointer">
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </motion.button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">{game.title}</h2>
                    <p className="text-sm text-slate-600">{game.desc}</p>
                </div>
            </div>

            <div className="flex flex-col items-center gap-6 py-8">
                <motion.div animate={{ scale: isActive ? [1, 1.1, 1] : 1 }} transition={{ duration: 2, repeat: isActive ? Infinity : 0 }} className={`w-64 h-64 rounded-full bg-gradient-to-br ${colors[currentColor]} to-transparent shadow-2xl`} />
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={startGame} disabled={isActive} className="px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-teal-400 to-cyan-500 shadow-lg cursor-pointer disabled:opacity-50">
                    {isActive ? 'Meditating...' : 'Start'}
                </motion.button>
                <p className="text-sm text-slate-600">Time: {timer}s | Points: {game.points}</p>
            </div>
        </motion.div>
    )
}

// Grounding Game Component
function GroundingGame({ game, onAddPoints, onBack }) {
    const steps = [
        { sense: 'See', items: ['5 things you can see'], color: 'from-blue-400' },
        { sense: 'Touch', items: ['4 things you can touch'], color: 'from-pink-400' },
        { sense: 'Hear', items: ['3 things you can hear'], color: 'from-yellow-400' },
        { sense: 'Smell', items: ['2 things you can smell'], color: 'from-purple-400' },
        { sense: 'Taste', items: ['1 thing you can taste'], color: 'from-red-400' },
    ]
    const [currentStep, setCurrentStep] = useState(0)
    const [hasAwarded, setHasAwarded] = useState(false)

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1)
        } else if (!hasAwarded && onAddPoints) {
            onAddPoints(game.points, `${game.title} - All steps completed`)
            setHasAwarded(true)
        }
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="flex items-center gap-4">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onBack} className="p-2 rounded-full bg-white/60 hover:bg-white shadow-sm cursor-pointer">
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </motion.button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">{game.title}</h2>
                    <p className="text-sm text-slate-600">{game.desc}</p>
                </div>
            </div>

            <div className="flex flex-col items-center gap-6 py-8">
                <motion.div key={currentStep} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`w-full max-w-md p-8 rounded-3xl bg-gradient-to-br ${steps[currentStep].color} to-transparent text-white text-center`}>
                    <p className="text-6xl font-bold mb-4">{steps[currentStep].sense}</p>
                    <p className="text-lg mb-6">{steps[currentStep].items[0]}</p>
                    <p className="text-sm opacity-90">Step {currentStep + 1} of {steps.length}</p>
                </motion.div>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={nextStep} className="px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-400 to-purple-500 shadow-lg cursor-pointer">
                    {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
                </motion.button>
                <p className="text-sm text-slate-600">Points: {game.points}</p>
            </div>
        </motion.div>
    )
}

// Simple Game Wrapper (for affirmation, puzzle, body-scan, focus-timer)
function SimpleGameWrapper({ game, onAddPoints, onBack }) {
    const [hasAwarded, setHasAwarded] = useState(false)

    const completeGame = () => {
        if (!hasAwarded && onAddPoints) {
            onAddPoints(game.points, `${game.title} - Completed`)
            setHasAwarded(true)
        }
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="flex items-center gap-4">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onBack} className="p-2 rounded-full bg-white/60 hover:bg-white shadow-sm cursor-pointer">
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </motion.button>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">{game.title}</h2>
                    <p className="text-sm text-slate-600">{game.desc}</p>
                </div>
            </div>

            <div className="flex flex-col items-center gap-6 py-16">
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${game.color} flex items-center justify-center shadow-2xl`}>
                    <game.icon className="w-16 h-16 text-white" />
                </motion.div>
                <p className="text-lg text-slate-600 text-center max-w-md">{game.desc}</p>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={completeGame} className={`px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r ${game.color} shadow-lg cursor-pointer`}>
                    Complete Activity
                </motion.button>
                <p className="text-sm text-slate-600">Earn <span className="font-bold text-amber-600">{game.points} points</span></p>
            </div>
        </motion.div>
    )
}

export default function WellnessGames({ onAddPoints }) {
    const [selectedGame, setSelectedGame] = useState(null)

    if (selectedGame) {
        const game = games.find(g => g.id === selectedGame)
        
        if (game.type === 'breathing') {
            return <BreathingGame game={game} onAddPoints={onAddPoints} onBack={() => setSelectedGame(null)} patterns={game.patterns} />
        } else if (game.type === 'meditation') {
            return <MeditationGame game={game} onAddPoints={onAddPoints} onBack={() => setSelectedGame(null)} />
        } else if (game.type === 'stress-relief') {
            return <StressReliefGame game={game} onAddPoints={onAddPoints} onBack={() => setSelectedGame(null)} />
        } else if (game.type === 'memory-game') {
            return <MemoryGame game={game} onAddPoints={onAddPoints} onBack={() => setSelectedGame(null)} />
        } else if (game.type === 'color-meditation') {
            return <ColorCalmGame game={game} onAddPoints={onAddPoints} onBack={() => setSelectedGame(null)} />
        } else if (game.type === 'grounding') {
            return <GroundingGame game={game} onAddPoints={onAddPoints} onBack={() => setSelectedGame(null)} />
        } else {
            return <SimpleGameWrapper game={game} onAddPoints={onAddPoints} onBack={() => setSelectedGame(null)} />
        }
    }

    return (
        <motion.div
            key="wellness"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-600 text-xs font-bold mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    Wellness Games Hub
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Mindful Activities</h2>
                <p className="text-slate-600 text-sm max-w-lg mx-auto">Choose a game to practice mindfulness, relieve stress, and earn points for your wellness journey</p>
            </div>

            {/* Game Cards Grid */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto"
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
                }}
            >
                {games.map((game) => (
                    <motion.button
                        key={game.id}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            show: { opacity: 1, y: 0 }
                        }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedGame(game.id)}
                        className="relative group overflow-hidden rounded-3xl p-6 text-left transition-all cursor-pointer"
                    >
                        {/* Background gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                        
                        {/* Glow on hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-0 group-hover:opacity-5 blur-xl transition-opacity`} />

                        {/* Border */}
                        <div className={`absolute inset-0 rounded-3xl border-2 opacity-20 group-hover:opacity-30 transition-all`} style={{ borderColor: `var(--color-${game.color.split('-')[1]})` }} />

                        {/* Content */}
                        <div className="relative z-10 space-y-4">
                            {/* Icon & Badge */}
                            <div className="flex items-start justify-between">
                                <motion.div
                                    whileHover={{ rotate: 12, scale: 1.1 }}
                                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center shadow-lg`}
                                >
                                    <game.icon className="w-6 h-6 text-white" />
                                </motion.div>
                                <span className={`px-2 py-1 rounded-lg bg-gradient-to-r ${game.color} text-white text-[10px] font-bold shadow-md`}>
                                    {game.badge}
                                </span>
                            </div>

                            {/* Title & Description */}
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 mb-1">{game.title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">{game.desc}</p>
                            </div>

                            {/* Stats */}
                            <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500 font-semibold">Difficulty</p>
                                    <p className="text-sm font-bold text-slate-700">{game.difficulty}</p>
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500 font-semibold">Duration</p>
                                    <p className="text-sm font-bold text-slate-700">{game.duration}</p>
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500 font-semibold">Points</p>
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                                        <p className="text-sm font-bold text-amber-600">{game.points}</p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA */}
                            <motion.div
                                whileHover={{ x: 4 }}
                                className="flex items-center gap-2 text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors pt-2"
                            >
                                <Play className="w-4 h-4" />
                                Start Now
                            </motion.div>
                        </div>
                    </motion.button>
                ))}
            </motion.div>

            {/* Tips Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="max-w-2xl mx-auto bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-6 border border-indigo-100"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    Wellness Tips 💡
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                    <li>✨ Practice daily for better results</li>
                    <li>✨ Find a quiet, comfortable space</li>
                    <li>✨ Consistency matters more than duration</li>
                    <li>✨ Combine different exercises for variety</li>
                </ul>
            </motion.div>
        </motion.div>
    )
}
