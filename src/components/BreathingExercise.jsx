import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Wind, Play, Pause, RotateCcw } from 'lucide-react'

const patterns = [
    { name: '4-7-8 Relaxing', inhale: 4, hold: 7, exhale: 8, color: 'from-sky-400 to-cyan-500' },
    { name: 'Box Breathing', inhale: 4, hold: 4, exhale: 4, holdAfter: 4, color: 'from-lavender-400 to-indigo-500' },
    { name: 'Simple Calm', inhale: 4, hold: 2, exhale: 6, color: 'from-sage-400 to-emerald-500' },
]

export default function BreathingExercise({ onAddPoints }) {
    const [selectedPattern, setSelectedPattern] = useState(0)
    const [isActive, setIsActive] = useState(false)
    const [phase, setPhase] = useState('ready')
    const [timer, setTimer] = useState(0)
    const [cycles, setCycles] = useState(0)
    const [hasAwarded, setHasAwarded] = useState(false)
    const intervalRef = useRef(null)

    const pattern = patterns[selectedPattern]

    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current)
        }
    }, [])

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
        
        // Award points if completed at least 1 cycle and not yet awarded
        if (cycles > 0 && !hasAwarded && onAddPoints) {
            const points = cycles * 5 // 5 points per cycle
            onAddPoints(points, `Breathing Exercise: ${cycles} cycle${cycles > 1 ? 's' : ''} completed`)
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

    return (
        <motion.div
            key="breathe"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100/60 text-sky-600 text-xs font-medium mb-3">
                    <Wind className="w-3.5 h-3.5" />
                    Breathing Exercise
                </div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">Find your calm</h2>
                <p className="text-slate-400 text-sm">Choose a pattern and follow the circle</p>
            </div>

            {/* Pattern Selection */}
            <div className="flex gap-2 justify-center flex-wrap">
                {patterns.map((p, i) => (
                    <button
                        key={p.name}
                        onClick={() => { setSelectedPattern(i); if (isActive) stopBreathing() }}
                        className={`
              px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer
              ${selectedPattern === i
                                ? 'bg-gradient-to-r ' + p.color + ' text-white shadow-lg'
                                : 'bg-white/60 text-slate-500 hover:bg-white hover:shadow-md'
                            }
            `}
                    >
                        {p.name}
                    </button>
                ))}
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
                        className={`
              flex items-center gap-2 px-6 py-3 rounded-2xl font-medium text-white shadow-lg transition-all cursor-pointer
              bg-gradient-to-r ${pattern.color}
            `}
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
                        className={`text-sm font-medium ${getPhaseColor()}`}
                    >
                        {cycles} cycle{cycles !== 1 ? 's' : ''} completed 🌿
                    </motion.p>
                )}
            </div>

            {/* Info */}
            <div className="max-w-sm mx-auto bg-white/50 rounded-2xl p-4 text-center">
                <p className="text-xs text-slate-400 leading-relaxed">
                    <strong className="text-slate-500">Pattern:</strong> Inhale {pattern.inhale}s → Hold {pattern.hold}s → Exhale {pattern.exhale}s
                    {pattern.holdAfter && ` → Hold ${pattern.holdAfter}s`}
                </p>
            </div>
        </motion.div>
    )
}
