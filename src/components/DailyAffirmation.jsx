import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, RefreshCw } from 'lucide-react'

const affirmations = [
    { text: "You are enough, exactly as you are.", author: "Self-compassion" },
    { text: "It's okay to take things one step at a time.", author: "Mindfulness" },
    { text: "Your feelings are valid and they matter.", author: "Emotional awareness" },
    { text: "You don't have to carry everything alone.", author: "Connection" },
    { text: "Today, I choose peace over perfection.", author: "Self-care" },
    { text: "You are stronger than you think.", author: "Resilience" },
    { text: "Healing isn't linear, and that's okay.", author: "Growth" },
    { text: "You deserve kindness — especially from yourself.", author: "Self-love" },
    { text: "This moment will pass. Breathe.", author: "Presence" },
    { text: "You are worthy of love and belonging.", author: "Brené Brown" },
    { text: "Small steps still move you forward.", author: "Progress" },
    { text: "Your story isn't over yet.", author: "Hope" },
    { text: "Rest is a form of productivity.", author: "Well-being" },
    { text: "You are allowed to set boundaries.", author: "Self-respect" },
    { text: "Every sunrise is a new beginning.", author: "Renewal" },
]

export default function DailyAffirmation() {
    const [index, setIndex] = useState(() => {
        const today = new Date().toDateString()
        const saved = localStorage.getItem('haven_affirmation_date')
        const savedIdx = localStorage.getItem('haven_affirmation_idx')
        if (saved === today && savedIdx) return parseInt(savedIdx)
        const newIdx = Math.floor(Math.random() * affirmations.length)
        localStorage.setItem('haven_affirmation_date', today)
        localStorage.setItem('haven_affirmation_idx', String(newIdx))
        return newIdx
    })

    const [animKey, setAnimKey] = useState(0)

    const shuffle = () => {
        let newIdx
        do { newIdx = Math.floor(Math.random() * affirmations.length) } while (newIdx === index)
        setIndex(newIdx)
        setAnimKey(k => k + 1)
    }

    const aff = affirmations[index]

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative max-w-md mx-auto p-5 rounded-2xl glass shadow-lg overflow-hidden group"
        >
            {/* Subtle glow */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-lavender-300/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-sage-300/20 rounded-full blur-2xl" />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-lavender-500">
                        <Quote className="w-4 h-4" />
                        <span className="text-xs font-medium">Daily Affirmation</span>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.1, rotate: 180 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={shuffle}
                        className="p-1.5 rounded-lg hover:bg-white/50 text-slate-400 hover:text-lavender-500 transition-colors cursor-pointer"
                    >
                        <RefreshCw className="w-3.5 h-3.5" />
                    </motion.button>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={animKey}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                    >
                        <p className="text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed italic">
                            "{aff.text}"
                        </p>
                        <p className="text-xs text-slate-400 mt-2">— {aff.author}</p>
                    </motion.div>
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
