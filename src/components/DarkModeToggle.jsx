import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

// Tiny sparkle particles that burst on toggle
function SparkleParticle({ delay, angle, distance }) {
    return (
        <motion.div
            initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
            animate={{
                scale: [0, 1.5, 0],
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance,
                opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.6, delay, ease: 'easeOut' }}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
                background: 'radial-gradient(circle, #ffd700, #ff6b00)',
                top: '50%',
                left: '50%',
                filter: 'blur(0.5px)',
            }}
        />
    )
}

export default function DarkModeToggle({ isDark, onToggle }) {
    const [showSparkles, setShowSparkles] = useState(false)
    const [sparkleKey, setSparkleKey] = useState(0)

    const handleToggle = () => {
        setShowSparkles(true)
        setSparkleKey(k => k + 1)
        onToggle()
        setTimeout(() => setShowSparkles(false), 800)
    }

    // Generate sparkle positions
    const sparkles = Array.from({ length: 8 }, (_, i) => ({
        angle: (i / 8) * Math.PI * 2,
        distance: 20 + Math.random() * 10,
        delay: Math.random() * 0.15,
    }))

    return (
        <motion.div className="relative">
            {/* Pulsing glow ring */}
            <motion.div
                animate={{
                    boxShadow: isDark
                        ? ['0 0 8px rgba(99,102,241,0.3)', '0 0 20px rgba(99,102,241,0.5)', '0 0 8px rgba(99,102,241,0.3)']
                        : ['0 0 8px rgba(251,191,36,0.3)', '0 0 20px rgba(251,191,36,0.5)', '0 0 8px rgba(251,191,36,0.3)'],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full pointer-events-none"
            />

            <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.85 }}
                onClick={handleToggle}
                className="relative w-16 h-8 rounded-full cursor-pointer transition-all duration-500 flex items-center px-1 overflow-visible"
                style={{
                    background: isDark
                        ? 'linear-gradient(135deg, #1e1b4b, #312e81, #4338ca)'
                        : 'linear-gradient(135deg, #fde68a, #fbbf24, #f59e0b)',
                    boxShadow: isDark
                        ? '0 4px 15px rgba(99,102,241,0.3), inset 0 1px 2px rgba(255,255,255,0.1)'
                        : '0 4px 15px rgba(251,191,36,0.3), inset 0 1px 2px rgba(255,255,255,0.3)',
                }}
            >
                {/* Stars in dark mode background */}
                <AnimatePresence>
                    {isDark && (
                        <>
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={`star-${i}`}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{
                                        opacity: [0.4, 1, 0.4],
                                        scale: [0.5, 1, 0.5],
                                    }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: i * 0.6,
                                    }}
                                    className="absolute w-1 h-1 bg-white rounded-full"
                                    style={{
                                        top: `${30 + i * 15}%`,
                                        left: `${15 + i * 12}%`,
                                    }}
                                />
                            ))}
                        </>
                    )}
                </AnimatePresence>

                {/* Sliding thumb */}
                <motion.div
                    animate={{ x: isDark ? 28 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                    className="relative w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center z-10"
                    style={{
                        boxShadow: isDark
                            ? '0 2px 10px rgba(99,102,241,0.4)'
                            : '0 2px 10px rgba(251,191,36,0.4)',
                    }}
                >
                    <AnimatePresence mode="wait">
                        {isDark ? (
                            <motion.div
                                key="moon"
                                initial={{ rotate: -90, scale: 0 }}
                                animate={{ rotate: 0, scale: 1 }}
                                exit={{ rotate: 90, scale: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="sun"
                                initial={{ rotate: 90, scale: 0 }}
                                animate={{ rotate: 0, scale: 1 }}
                                exit={{ rotate: -90, scale: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Sun className="w-3.5 h-3.5 text-amber-600" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.button>

            {/* Sparkle burst on toggle */}
            <AnimatePresence>
                {showSparkles && (
                    <div key={sparkleKey} className="absolute inset-0 pointer-events-none">
                        {sparkles.map((s, i) => (
                            <SparkleParticle key={i} {...s} />
                        ))}
                    </div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
