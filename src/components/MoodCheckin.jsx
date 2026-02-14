import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, TrendingUp } from 'lucide-react'

const moods = [
    { emoji: '😊', label: 'Happy', color: 'from-amber-300 to-yellow-400', message: "That's wonderful! Keep shining ✨" },
    { emoji: '😌', label: 'Calm', color: 'from-sage-300 to-emerald-400', message: 'Peace suits you. Enjoy this moment 🌿' },
    { emoji: '😐', label: 'Neutral', color: 'from-slate-300 to-slate-400', message: "It's okay to just be. You're doing fine 🫶" },
    { emoji: '😔', label: 'Sad', color: 'from-sky-300 to-blue-400', message: 'Sadness is valid. Be gentle with yourself 💙' },
    { emoji: '😟', label: 'Anxious', color: 'from-lavender-300 to-purple-400', message: 'Try a breathing exercise. You are safe here 🌸' },
    { emoji: '😡', label: 'Angry', color: 'from-rose-300 to-red-400', message: 'Your anger is heard. Let it pass like a wave 🌊' },
    { emoji: '😴', label: 'Tired', color: 'from-indigo-300 to-violet-400', message: 'Rest is not laziness. You deserve a break 🌙' },
    { emoji: '🥰', label: 'Loved', color: 'from-pink-300 to-rose-400', message: 'Love looks beautiful on you 💕' },
]

export default function MoodCheckin({ onAddPoints }) {
    const [selected, setSelected] = useState(null)
    const [history, setHistory] = useState([])
    const [showHistory, setShowHistory] = useState(false)

    useEffect(() => {
        const saved = localStorage.getItem('haven_mood_history')
        if (saved) setHistory(JSON.parse(saved))
    }, [])

    const handleSelect = (mood) => {
        setSelected(mood)
        const entry = {
            ...mood,
            timestamp: new Date().toISOString(),
        }
        const updated = [entry, ...history].slice(0, 30)
        setHistory(updated)
        localStorage.setItem('haven_mood_history', JSON.stringify(updated))
        
        // Award points for mood check-in
        if (onAddPoints) {
            onAddPoints(10, `Mood Check-in: ${mood.label}`)
        }
    }

    const getTimeLabel = (iso) => {
        const d = new Date(iso)
        const now = new Date()
        const diff = now - d
        if (diff < 60000) return 'just now'
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
        return d.toLocaleDateString()
    }

    return (
        <motion.div
            key="mood"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/60 text-rose-600 text-xs font-medium mb-3">
                    <Heart className="w-3.5 h-3.5" />
                    Mood Check-in
                </div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">How are you feeling?</h2>
                <p className="text-slate-400 text-sm">There are no wrong answers. Be honest with yourself.</p>
            </div>

            {/* Mood Grid */}
            <motion.div
                className="grid grid-cols-4 gap-3 max-w-sm mx-auto"
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
                }}
            >
                {moods.map((mood) => (
                    <motion.button
                        key={mood.label}
                        variants={{
                            hidden: { opacity: 0, scale: 0.8 },
                            show: { opacity: 1, scale: 1 }
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleSelect(mood)}
                        className={`
              flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all duration-300 cursor-pointer border-2
              ${selected?.label === mood.label
                                ? 'border-sage-400 bg-sage-50 shadow-lg'
                                : 'border-transparent bg-white/60 hover:bg-white hover:shadow-md'
                            }
            `}
                    >
                        <span className="text-3xl">{mood.emoji}</span>
                        <span className="text-[11px] font-medium text-slate-500">{mood.label}</span>
                    </motion.button>
                ))}
            </motion.div>

            {/* Response Message */}
            <AnimatePresence mode="wait">
                {selected && (
                    <motion.div
                        key={selected.label}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`mx-auto max-w-sm p-5 rounded-2xl bg-gradient-to-br ${selected.color} text-white text-center shadow-xl`}
                    >
                        <span className="text-4xl block mb-3">{selected.emoji}</span>
                        <p className="font-medium text-lg mb-1">Feeling {selected.label}</p>
                        <p className="text-white/90 text-sm">{selected.message}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* History Toggle */}
            {history.length > 0 && (
                <div className="max-w-sm mx-auto">
                    <button
                        onClick={() => setShowHistory(!showHistory)}
                        className="flex items-center gap-2 text-sm text-slate-400 hover:text-sage-600 transition-colors mx-auto cursor-pointer"
                    >
                        <TrendingUp className="w-4 h-4" />
                        {showHistory ? 'Hide' : 'Show'} recent moods ({history.length})
                    </button>

                    <AnimatePresence>
                        {showHistory && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3 space-y-2 overflow-hidden"
                            >
                                {history.slice(0, 10).map((entry, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex items-center gap-3 p-2.5 rounded-xl bg-white/60 backdrop-blur"
                                    >
                                        <span className="text-xl">{entry.emoji}</span>
                                        <span className="text-sm text-slate-600 flex-1">{entry.label}</span>
                                        <span className="text-xs text-slate-400">{getTimeLabel(entry.timestamp)}</span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </motion.div>
    )
}
