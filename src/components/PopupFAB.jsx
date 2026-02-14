import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Heart, Wind, MessageCircleHeart, Sparkles, X } from 'lucide-react'

const quickActions = [
    { id: 'mood', icon: Heart, label: 'Mood', gradient: 'from-rose-400 to-pink-500', delay: 0 },
    { id: 'breathe', icon: Wind, label: 'Breathe', gradient: 'from-sky-400 to-cyan-500', delay: 0.05 },
    { id: 'chat', icon: MessageCircleHeart, label: 'Chat', gradient: 'from-teal-400 to-emerald-500', delay: 0.1 },
    { id: 'gratitude', icon: Sparkles, label: 'Gratitude', gradient: 'from-amber-400 to-orange-500', delay: 0.15 },
]

export default function PopupFAB({ onNavigate }) {
    const [isOpen, setIsOpen] = useState(false)

    const handleAction = (tabId) => {
        onNavigate(tabId)
        setIsOpen(false)
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-center gap-3">
            {/* Main FAB button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl cursor-pointer relative overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #568456, #8b5cf6)',
                    boxShadow: '0 8px 30px rgba(86,132,86,0.4)',
                }}
            >
                {/* Animated glow */}
                <motion.div
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/20"
                />
                <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                    {isOpen ? (
                        <X className="w-6 h-6 text-white relative z-10" />
                    ) : (
                        <Plus className="w-6 h-6 text-white relative z-10" />
                    )}
                </motion.div>
            </motion.button>

            {/* Popup action buttons */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/10 backdrop-blur-sm -z-10"
                        />

                        {quickActions.map((action, i) => (
                            <motion.div
                                key={action.id}
                                initial={{ scale: 0, y: 20, opacity: 0 }}
                                animate={{ scale: 1, y: 0, opacity: 1 }}
                                exit={{ scale: 0, y: 20, opacity: 0 }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 400,
                                    damping: 22,
                                    delay: action.delay,
                                }}
                                className="flex items-center gap-3"
                            >
                                {/* Label tooltip */}
                                <motion.span
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    transition={{ delay: action.delay + 0.1 }}
                                    className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur shadow-lg text-xs font-semibold text-slate-600"
                                    style={{ fontFamily: 'Outfit, sans-serif' }}
                                >
                                    {action.label}
                                </motion.span>

                                {/* Action button */}
                                <motion.button
                                    whileHover={{ scale: 1.15, rotate: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleAction(action.id)}
                                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg cursor-pointer`}
                                >
                                    <action.icon className="w-5 h-5 text-white" />
                                </motion.button>
                            </motion.div>
                        ))}
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
