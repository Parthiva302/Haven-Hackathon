
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Sparkles, User, Target, Heart } from 'lucide-react'

export default function Onboarding({ onComplete }) {
    const [step, setStep] = useState(1)
    const [name, setName] = useState('')
    const [goal, setGoal] = useState('')
    const [bio, setBio] = useState('')

    const goals = [
        "Reduce Anxiety 🌿",
        "Sleep Better 🌙",
        "Improve Focus 🎯",
        "Track Mood 📊",
        "Practice Gratitude ✨",
        "Just Exploring 🚀"
    ]

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1)
        } else {
            const userData = {
                name,
                goal,
                bio: bio || "Ready to start my journey.",
                joined: new Date().toISOString()
            }
            localStorage.setItem('haven_user', JSON.stringify(userData))
            localStorage.setItem('haven_onboarding_complete', 'true')
            onComplete(userData)
        }
    }

    const isStepValid = () => {
        if (step === 1) return name.trim().length > 0
        if (step === 2) return goal.length > 0
        if (step === 3) return true // Bio is optional
        return false
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden relative"
            >
                {/* Progress Bar */}
                <div className="absolute top-0 left-0 h-1.5 bg-slate-100 dark:bg-slate-700 w-full">
                    <motion.div
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                        initial={{ width: '0%' }}
                        animate={{ width: `${(step / 3) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                <div className="p-8 pb-24 min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center mb-4">
                                    <Sparkles className="w-8 h-8 text-indigo-500" />
                                </div>
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                    Welcome to Haven
                                </h2>
                                <p className="text-slate-500 dark:text-slate-400 text-lg">
                                    A safe space for your mind to breathe, reflect, and grow. Let's start with your name.
                                </p>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        autoFocus
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && isStepValid() && handleNext()}
                                        placeholder="What should we call you?"
                                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-lg transition-all"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center mb-4">
                                    <Target className="w-8 h-8 text-pink-500" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                    What brings you here?
                                </h2>
                                <p className="text-slate-500 dark:text-slate-400">
                                    Select your primary focus so we can personalize your experience.
                                </p>
                                <div className="grid grid-cols-2 gap-3">
                                    {goals.map((g) => (
                                        <button
                                            key={g}
                                            onClick={() => setGoal(g)}
                                            className={`p-4 rounded-xl text-left text-sm font-medium transition-all border-2 ${goal === g
                                                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                                                    : 'border-slate-100 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-800'
                                                }`}
                                        >
                                            {g}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center mb-4">
                                    <Heart className="w-8 h-8 text-amber-500" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                    A bit about yourself
                                </h2>
                                <p className="text-slate-500 dark:text-slate-400">
                                    Write a short bio or affirmation for your profile. (Optional)
                                </p>
                                <textarea
                                    autoFocus
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    placeholder="I am..."
                                    className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none text-lg transition-all h-32 resize-none"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer buttons */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                    <button
                        onClick={() => setStep(step - 1)}
                        className={`text-slate-400 hover:text-slate-600 font-medium px-4 py-2 ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
                    >
                        Back
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={!isStepValid()}
                        className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:scale-100 disabled:shadow-none transition-all"
                    >
                        {step === 3 ? 'Get Started' : 'Continue'}
                        {step === 3 ? <Sparkles className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    )
}
