import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, Heart } from 'lucide-react'

export default function SplashScreen({ onComplete }) {
    const [show, setShow] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setShow(false)
            setTimeout(onComplete, 600)
        }, 2800)
        return () => clearTimeout(timer)
    }, [onComplete])

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center animated-gradient"
                >
                    {/* Decorative circles */}
                    <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute w-96 h-96 rounded-full bg-sage-300/20 blur-3xl"
                    />
                    <motion.div
                        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.15, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute w-80 h-80 rounded-full bg-lavender-300/20 blur-3xl"
                    />

                    <div className="text-center relative z-10">
                        {/* Logo animation */}
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                            className="mx-auto mb-6"
                        >
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sage-400 to-lavender-400 flex items-center justify-center shadow-2xl shadow-sage-400/30 mx-auto">
                                <Leaf className="w-10 h-10 text-white" />
                            </div>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            className="text-4xl font-bold gradient-text mb-3"
                        >
                            Haven
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.5 }}
                            className="text-slate-500 text-sm"
                        >
                            your safe space for emotional well-being
                        </motion.p>

                        {/* Loading dots */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.3 }}
                            className="flex justify-center gap-1.5 mt-8"
                        >
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
                                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                                    className="w-2 h-2 rounded-full bg-sage-400"
                                />
                            ))}
                        </motion.div>

                        {/* Heart pulse */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.6 }}
                            className="mt-6"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <Heart className="w-5 h-5 text-rose-300 mx-auto" />
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
