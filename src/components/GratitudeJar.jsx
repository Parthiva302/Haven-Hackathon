import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Plus, Trash2, X, PartyPopper } from 'lucide-react'
import { triggerConfetti } from '../utils/confetti'

export default function GratitudeJar() {
    const [entries, setEntries] = useState([])
    const [input, setInput] = useState('')
    const [showAdd, setShowAdd] = useState(false)
    const [highlighted, setHighlighted] = useState(null)

    useEffect(() => {
        const saved = localStorage.getItem('haven_gratitude')
        if (saved) setEntries(JSON.parse(saved))
    }, [])

    const addEntry = () => {
        if (!input.trim()) return
        const entry = {
            id: Date.now(),
            text: input.trim(),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            color: colors[Math.floor(Math.random() * colors.length)],
        }
        const updated = [entry, ...entries]
        setEntries(updated)
        localStorage.setItem('haven_gratitude', JSON.stringify(updated))
        setInput('')
        setShowAdd(false)
        setHighlighted(entry.id)
        triggerConfetti() // 🎉 Celebrate!
        setTimeout(() => setHighlighted(null), 2000)
    }

    const removeEntry = (id) => {
        const updated = entries.filter(e => e.id !== id)
        setEntries(updated)
        localStorage.setItem('haven_gratitude', JSON.stringify(updated))
    }

    const colors = [
        'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-200/50',
        'bg-gradient-to-br from-rose-100 to-pink-100 border-rose-200/50',
        'bg-gradient-to-br from-sky-100 to-cyan-100 border-sky-200/50',
        'bg-gradient-to-br from-sage-100 to-emerald-100 border-sage-200/50',
        'bg-gradient-to-br from-lavender-100 to-indigo-100 border-lavender-200/50',
        'bg-gradient-to-br from-yellow-100 to-lime-100 border-yellow-200/50',
    ]

    // Milestone messages
    const getMilestoneMessage = () => {
        if (entries.length === 1) return "🌱 Your first gratitude! This is the beginning of something beautiful."
        if (entries.length === 5) return "⭐ 5 gratitudes! You're building a wonderful practice."
        if (entries.length === 10) return "🌟 10 gratitudes! Your jar is filling up with joy."
        if (entries.length === 25) return "🏆 25 gratitudes! You have an amazing ability to find beauty in life."
        if (entries.length === 50) return "✨ 50 gratitudes! You are a master of appreciation."
        if (entries.length % 10 === 0 && entries.length > 0) return `🎉 ${entries.length} gratitudes and counting!`
        return null
    }

    const milestone = getMilestoneMessage()

    return (
        <motion.div
            key="gratitude"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/60 text-amber-600 text-xs font-medium mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    Gratitude Jar
                </div>
                <h2 className="text-2xl font-semibold text-slate-800 dark:text-white mb-2">Count your blessings</h2>
                <p className="text-slate-400 text-sm">Small joys add up. Capture them here.</p>
            </div>

            {/* Add Button */}
            <div className="flex justify-center">
                <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowAdd(true)}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-medium text-sm shadow-xl shadow-amber-200/50 cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    Add Gratitude
                    <PartyPopper className="w-4 h-4 opacity-70" />
                </motion.button>
            </div>

            {/* Milestone */}
            <AnimatePresence>
                {milestone && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <p className="text-sm text-amber-600 font-medium">{milestone}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Add Modal */}
            <AnimatePresence>
                {showAdd && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="max-w-sm mx-auto glass rounded-2xl p-5 shadow-xl"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">What are you grateful for?</p>
                            <button onClick={() => setShowAdd(false)} className="text-slate-300 hover:text-slate-500 cursor-pointer">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addEntry()}
                            placeholder="e.g. A warm cup of tea ☕"
                            className="w-full px-4 py-3 rounded-xl bg-sand-50 dark:bg-slate-800 border border-sand-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm"
                            autoFocus
                            maxLength={200}
                        />
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={addEntry}
                            disabled={!input.trim()}
                            className={`
                w-full mt-3 py-2.5 rounded-xl font-medium text-sm transition-all cursor-pointer
                ${input.trim()
                                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg'
                                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                }
              `}
                        >
                            Add to Jar ✨
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Entries Grid */}
            {entries.length > 0 ? (
                <motion.div
                    className="columns-2 gap-3 max-w-md mx-auto"
                    layout
                >
                    <AnimatePresence>
                        {entries.map((entry) => (
                            <motion.div
                                key={entry.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
                                animate={{
                                    opacity: 1,
                                    scale: highlighted === entry.id ? [1, 1.08, 1] : 1,
                                    rotate: 0,
                                }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                whileHover={{ y: -3, scale: 1.02 }}
                                className={`
                  break-inside-avoid mb-3 p-4 rounded-2xl border shadow-sm group relative cursor-default
                  ${entry.color}
                `}
                            >
                                <button
                                    onClick={() => removeEntry(entry.id)}
                                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full bg-white/60 text-slate-400 hover:text-red-400 cursor-pointer"
                                >
                                    <Trash2 className="w-3 h-3" />
                                </button>
                                <p className="text-sm text-slate-700 leading-relaxed">{entry.text}</p>
                                <p className="text-[10px] text-slate-400 mt-2">{entry.date}</p>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="w-20 h-20 rounded-3xl bg-amber-100/60 flex items-center justify-center mx-auto mb-4"
                    >
                        <Sparkles className="w-10 h-10 text-amber-300" />
                    </motion.div>
                    <p className="text-slate-400 text-sm">Your jar is empty. Start collecting moments of gratitude!</p>
                </motion.div>
            )}

            {/* Count */}
            {entries.length > 0 && (
                <p className="text-center text-sm text-slate-400">
                    🫙 <span className="font-semibold text-amber-500">{entries.length}</span> thing{entries.length !== 1 ? 's' : ''} you're grateful for
                </p>
            )}
        </motion.div>
    )
}
