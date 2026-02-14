import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CloudRain, Send, Wind } from 'lucide-react'

export default function ThoughtRelease() {
    const [text, setText] = useState('')
    const [releasing, setReleasing] = useState(false)
    const [releasedTexts, setReleasedTexts] = useState([])
    const [showMessage, setShowMessage] = useState(false)
    const [releaseCount, setReleaseCount] = useState(
        () => parseInt(localStorage.getItem('haven_release_count') || '0')
    )

    const handleRelease = () => {
        if (!text.trim()) return

        setReleasing(true)
        setReleasedTexts(prev => [...prev, { id: Date.now(), text: text.trim() }])
        setText('')

        setTimeout(() => {
            setReleasing(false)
            setShowMessage(true)
            const newCount = releaseCount + 1
            setReleaseCount(newCount)
            localStorage.setItem('haven_release_count', String(newCount))
            setTimeout(() => setShowMessage(false), 4000)
        }, 2500)
    }

    const messages = [
        "You've let it go. You are lighter now. 🕊️",
        "Released into the sky. It no longer holds power over you. ✨",
        "Goodbye, heavy thought. Welcome, peace. 🌿",
        "You are strong enough to let go. 💜",
        "That thought has dissolved. Breathe. 🌸",
    ]

    const randomMessage = messages[releaseCount % messages.length]

    return (
        <motion.div
            key="release"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100/60 text-lavender-600 text-xs font-medium mb-3">
                    <CloudRain className="w-3.5 h-3.5" />
                    Thought Release
                </div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">Let it go</h2>
                <p className="text-slate-400 text-sm">Write what weighs on you. Then watch it float away.</p>
            </div>

            {/* Release Area */}
            <div className="max-w-md mx-auto relative">
                {/* Floating released texts */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none -top-20">
                    <AnimatePresence>
                        {releasedTexts.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0.8, y: 200, x: Math.random() * 100 - 50 }}
                                animate={{
                                    opacity: 0,
                                    y: -300,
                                    x: [0, Math.random() * 60 - 30, Math.random() * 80 - 40],
                                    scale: [1, 0.8, 0.5],
                                    rotate: [0, Math.random() * 20 - 10],
                                }}
                                transition={{ duration: 3, ease: 'easeOut' }}
                                onAnimationComplete={() => {
                                    setReleasedTexts(prev => prev.filter(t => t.id !== item.id))
                                }}
                                className="absolute left-1/2 top-1/2 -translate-x-1/2 max-w-[200px] px-3 py-2 rounded-xl bg-lavender-200/40 text-lavender-500/70 text-xs text-center backdrop-blur-sm"
                            >
                                {item.text.slice(0, 60)}...
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Input Card */}
                <motion.div
                    className="relative bg-white/70 backdrop-blur rounded-3xl p-6 shadow-xl border border-white/80"
                    animate={releasing ? { scale: [1, 0.98, 1] } : {}}
                >
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="What's on your mind? Write it here... this is never saved or shared."
                        className="w-full h-36 bg-transparent resize-none text-slate-700 placeholder:text-slate-300 focus:outline-none text-sm leading-relaxed"
                        maxLength={500}
                    />

                    <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-slate-300">{text.length}/500</span>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleRelease}
                            disabled={!text.trim() || releasing}
                            className={`
                flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm shadow-lg transition-all cursor-pointer
                ${text.trim()
                                    ? 'bg-gradient-to-r from-lavender-400 to-indigo-500 text-white'
                                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                }
              `}
                        >
                            {releasing ? (
                                <>
                                    <Wind className="w-4 h-4 animate-spin" />
                                    Releasing...
                                </>
                            ) : (
                                <>
                                    <Send className="w-4 h-4" />
                                    Release
                                </>
                            )}
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Response Message */}
            <AnimatePresence>
                {showMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="max-w-sm mx-auto p-5 rounded-2xl bg-gradient-to-br from-lavender-100 to-indigo-100 text-center"
                    >
                        <p className="text-lavender-700 font-medium">{randomMessage}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Stats */}
            {releaseCount > 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                >
                    <p className="text-sm text-slate-400">
                        You've released <span className="font-semibold text-lavender-500">{releaseCount}</span> thought{releaseCount !== 1 ? 's' : ''} here 🕊️
                    </p>
                </motion.div>
            )}

            {/* Privacy Note */}
            <div className="max-w-sm mx-auto bg-white/40 rounded-2xl p-4 text-center">
                <p className="text-xs text-slate-400 leading-relaxed">
                    🔒 <strong className="text-slate-500">Private & Safe:</strong> Your thoughts are never stored, saved, or sent anywhere. They disappear completely.
                </p>
            </div>
        </motion.div>
    )
}
