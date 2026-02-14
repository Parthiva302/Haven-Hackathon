import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UserPlus, Mail, Lock, Eye, EyeOff, User, Flame, Sparkles, Phone, Calendar, Moon, Sun } from 'lucide-react'

// 3D Fire Particle System (same engine as login, different color palette)
function FireParticles() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        let animationId
        let particles = []

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio
            canvas.height = canvas.offsetHeight * window.devicePixelRatio
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
        }
        resize()
        window.addEventListener('resize', resize)

        class Particle {
            constructor() { this.reset() }
            reset() {
                this.x = Math.random() * canvas.offsetWidth
                this.y = canvas.offsetHeight + Math.random() * 40
                this.size = Math.random() * 6 + 2
                this.speedY = -(Math.random() * 3 + 1.5)
                this.speedX = (Math.random() - 0.5) * 2
                this.life = 1
                this.decay = Math.random() * 0.015 + 0.005
                this.z = Math.random() * 100
                this.scale = 1 - this.z / 200
                // Purple-fire palette: violet, magenta, blue-hot
                const colors = [
                    [180, 60, 255], [255, 50, 150], [120, 40, 255],
                    [255, 100, 200], [200, 80, 255], [100, 20, 200]
                ]
                this.color = colors[Math.floor(Math.random() * colors.length)]
                this.rotateAngle = Math.random() * Math.PI * 2
                this.rotateSpeed = (Math.random() - 0.5) * 0.1
            }
            update() {
                this.x += this.speedX * this.scale
                this.y += this.speedY * this.scale
                this.life -= this.decay
                this.opacity = this.life * 0.8
                this.size *= 0.998
                this.rotateAngle += this.rotateSpeed
                this.speedX += (Math.random() - 0.5) * 0.15
                if (this.life <= 0) this.reset()
            }
            draw(ctx) {
                ctx.save()
                ctx.translate(this.x, this.y)
                ctx.rotate(this.rotateAngle)
                ctx.scale(this.scale, this.scale)
                ctx.globalAlpha = this.opacity
                const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * 2)
                gradient.addColorStop(0, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, 1)`)
                gradient.addColorStop(0.4, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, 0.6)`)
                gradient.addColorStop(1, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, 0)`)
                ctx.fillStyle = gradient
                ctx.beginPath()
                ctx.arc(0, 0, this.size * 2, 0, Math.PI * 2)
                ctx.fill()
                ctx.fillStyle = `rgba(255, 220, 255, ${this.opacity * 0.8})`
                ctx.beginPath()
                ctx.arc(0, 0, this.size * 0.4, 0, Math.PI * 2)
                ctx.fill()
                ctx.restore()
            }
        }

        class Ember {
            constructor() { this.reset() }
            reset() {
                this.x = Math.random() * canvas.offsetWidth
                this.y = canvas.offsetHeight + 20
                this.size = Math.random() * 2 + 0.5
                this.speedY = -(Math.random() * 5 + 2)
                this.speedX = (Math.random() - 0.5) * 4
                this.life = 1
                this.decay = Math.random() * 0.02 + 0.01
                this.trail = []
            }
            update() {
                this.trail.push({ x: this.x, y: this.y, opacity: this.life })
                if (this.trail.length > 8) this.trail.shift()
                this.x += this.speedX
                this.y += this.speedY
                this.speedY *= 0.99
                this.speedX += (Math.random() - 0.5) * 0.3
                this.life -= this.decay
                if (this.life <= 0) this.reset()
            }
            draw(ctx) {
                this.trail.forEach((t, i) => {
                    ctx.globalAlpha = t.opacity * 0.3 * (i / this.trail.length)
                    ctx.fillStyle = '#b44dff'
                    ctx.beginPath()
                    ctx.arc(t.x, t.y, this.size * 0.5, 0, Math.PI * 2)
                    ctx.fill()
                })
                ctx.globalAlpha = this.life
                ctx.fillStyle = '#e0aaff'
                ctx.shadowColor = '#b44dff'
                ctx.shadowBlur = 10
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                ctx.fill()
                ctx.shadowBlur = 0
            }
        }

        for (let i = 0; i < 80; i++) particles.push(new Particle())
        const embers = Array.from({ length: 25 }, () => new Ember())

        function animate() {
            ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)
            particles.forEach(p => { p.update(); p.draw(ctx) })
            embers.forEach(e => { e.update(); e.draw(ctx) })
            animationId = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            cancelAnimationFrame(animationId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0 }}
        />
    )
}

export default function RegisterPage({ onNavigate, onLogin }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [dob, setDob] = useState('')
    const [phone, setPhone] = useState('+91 ')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    
    // Sleep schedule setup state
    const [showSleepSetup, setShowSleepSetup] = useState(false)
    const [sleepStart, setSleepStart] = useState({ hours: 22, minutes: 0 })
    const [wakeUpTime, setWakeUpTime] = useState({ hours: 7, minutes: 0 })
    const [pendingUser, setPendingUser] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!name || !email || !password || !confirmPassword || !dob || !phone || phone === '+91 ') {
            setError('Please fill in all fields')
            return
        }
        // Validate Indian phone number: +91 followed by exactly 10 digits
        const phoneRegex = /^\+91\s?\d{10}$/
        if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
            setError('Phone must be +91 followed by 10 digits (e.g., +91 9876543210)')
            return
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }

        // Check if user exists
        const users = JSON.parse(localStorage.getItem('haven_users') || '[]')
        if (users.find(u => u.email === email)) {
            setError('Account with this email already exists')
            return
        }

        setIsLoading(true)
        setError('')

        setTimeout(() => {
            setIsLoading(false)

            // Create new user with all profile fields
            const newUser = { 
                name, 
                email, 
                password, 
                dob,
                phone,
                bio: 'Finding my peace, one breath at a time 🌿',
                location: '',
                joined: Date.now(),
                points: 0,
                level: 1
            }
            
            // Save to pending and show sleep setup
            setPendingUser(newUser)
            setShowSleepSetup(true)
        }, 1500)
    }

    const handleSleepSetupComplete = () => {
        if (!pendingUser) return
        
        // Save sleep schedule for the user
        localStorage.setItem(`haven_sleep_schedule_${pendingUser.email}`, JSON.stringify({
            sleepStart,
            wakeUpTime
        }))
        
        // Save the new user
        const users = JSON.parse(localStorage.getItem('haven_users') || '[]')
        users.push(pendingUser)
        localStorage.setItem('haven_users', JSON.stringify(users))
        
        // Login the user
        onLogin(pendingUser)
        setShowSleepSetup(false)
    }

    const inputClasses = "w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 focus:border-purple-400/50 focus:ring-2 focus:ring-purple-400/20 outline-none transition-all text-sm placeholder:text-slate-400"

    return (
        <motion.div
            key="register"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-[80vh] flex items-center justify-center relative overflow-hidden py-8"
        >
            {/* 3D Purple Fire Background */}
            <FireParticles />

            {/* Ambient glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-t from-purple-500/20 via-pink-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 left-1/4 w-[200px] h-[200px] bg-purple-400/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
            <div className="absolute bottom-10 right-1/4 w-[200px] h-[200px] bg-pink-400/15 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

            {/* Register Card */}
            <motion.div
                initial={{ y: 60, opacity: 0, rotateX: -15 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
                className="relative z-10 w-full max-w-md mx-4"
            >
                <div className="glass rounded-3xl p-8 shadow-2xl border border-purple-200/30 backdrop-blur-xl relative overflow-hidden">
                    {/* Fire glow at top */}
                    <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-gradient-to-b from-purple-400/30 to-transparent rounded-full blur-2xl" />

                    {/* Header */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-center mb-6 relative z-10"
                    >
                        <motion.div
                            animate={{
                                boxShadow: [
                                    '0 0 20px rgba(180,77,255,0.3)',
                                    '0 0 40px rgba(180,77,255,0.5)',
                                    '0 0 20px rgba(180,77,255,0.3)',
                                ],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-400 via-pink-500 to-violet-500 flex items-center justify-center"
                        >
                            <Flame className="w-8 h-8 text-white" />
                        </motion.div>
                        <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-violet-500 bg-clip-text text-transparent">
                                Create Account
                            </span>
                        </h2>
                        <p className="text-slate-300 text-sm font-semibold">Join the Haven community</p>
                    </motion.div>

                    {/* Error */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
                            >
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                        {/* Name */}
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.35 }}>
                            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputClasses} />
                            </div>
                        </motion.div>

                        {/* Email */}
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className={inputClasses} />
                            </div>
                        </motion.div>

                        {/* Password */}
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.45 }}>
                            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className={`${inputClasses} pr-12`} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-400 transition-colors cursor-pointer">
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </motion.div>

                        {/* Confirm Password */}
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
                            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Confirm Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" className={inputClasses} />
                            </div>
                        </motion.div>



                        {/* Date of Birth */}
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
                            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Date of Birth</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={inputClasses} />
                            </div>
                        </motion.div>

                        {/* Phone */}
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.65 }}>
                            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Phone (India)</label>
                            <div className="relative group">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                                <input type="tel" value={phone} onChange={(e) => {
                                    let val = e.target.value
                                    // Ensure +91 prefix
                                    if (!val.startsWith('+91')) val = '+91 ' + val.replace(/\D/g, '')
                                    // Limit to +91 + 10 digits
                                    const digitsOnly = val.replace(/\D/g, '')
                                    if (digitsOnly.length > 12) return
                                    setPhone(val)
                                }} placeholder="+91 9876543210" className={inputClasses} maxLength="15" />
                            </div>
                            <p className="text-xs text-slate-400 mt-1">Format: +91 with 10 digits</p>
                        </motion.div>



                        {/* Submit */}
                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-4 rounded-xl font-semibold text-white relative overflow-hidden cursor-pointer disabled:opacity-70 group mt-4"
                            style={{
                                background: 'linear-gradient(135deg, #b44dff, #ee0979, #b44dff)',
                                backgroundSize: '200% 200%',
                                animation: 'gradient-shift 3s ease infinite',
                                fontFamily: 'Poppins, sans-serif',
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-500 to-violet-400 opacity-0 group-hover:opacity-30 blur-xl transition-opacity" />
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {isLoading ? (
                                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                        <Sparkles className="w-5 h-5" />
                                    </motion.div>
                                ) : (
                                    <>
                                        <UserPlus className="w-4 h-4" />
                                        Create Account
                                    </>
                                )}
                            </span>
                        </motion.button>
                    </form>

                    {/* Login link */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.85 }}
                        className="text-center mt-6 relative z-10"
                    >
                        <p className="text-sm text-slate-300 font-semibold">
                            Already have an account?{' '}
                            <button
                                onClick={() => onNavigate('login')}
                                className="text-purple-400 hover:text-purple-300 font-semibold transition-colors cursor-pointer"
                                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                            >
                                Sign in ✨
                            </button>
                        </p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Sleep Schedule Setup Modal */}
            <AnimatePresence>
                {showSleepSetup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass rounded-3xl p-8 max-w-md w-full space-y-6 border border-purple-300/50"
                        >
                            <div className="text-center">
                                <h2 className="text-2xl font-bold text-slate-100" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    ✨ Set Your Sleep Schedule
                                </h2>
                                <p className="text-sm text-slate-400 mt-2">
                                    Help us track your wellness better
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 mb-2">
                                        <Moon className="w-4 h-4 text-purple-400" /> Sleep Time
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="time"
                                            value={`${String(sleepStart.hours).padStart(2, '0')}:${String(sleepStart.minutes).padStart(2, '0')}`}
                                            onChange={(e) => {
                                                const [h, m] = e.target.value.split(':').map(Number)
                                                setSleepStart({ hours: h, minutes: m })
                                            }}
                                            className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-slate-100 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
                                        />
                                        <span className="text-sm font-semibold text-purple-300 px-2 py-2 rounded-lg bg-purple-500/20 min-w-fit">
                                            {sleepStart.hours >= 12 ? sleepStart.hours === 12 ? '12' : sleepStart.hours - 12 : sleepStart.hours === 0 ? '12' : sleepStart.hours}:{String(sleepStart.minutes).padStart(2, '0')} {sleepStart.hours >= 12 ? 'PM' : 'AM'}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 mb-2">
                                        <Sun className="w-4 h-4 text-amber-400" /> Wake Up Time
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="time"
                                            value={`${String(wakeUpTime.hours).padStart(2, '0')}:${String(wakeUpTime.minutes).padStart(2, '0')}`}
                                            onChange={(e) => {
                                                const [h, m] = e.target.value.split(':').map(Number)
                                                setWakeUpTime({ hours: h, minutes: m })
                                            }}
                                            className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-slate-100 text-sm focus:ring-2 focus:ring-amber-400 outline-none"
                                        />
                                        <span className="text-sm font-semibold text-amber-300 px-2 py-2 rounded-lg bg-amber-500/20 min-w-fit">
                                            {wakeUpTime.hours >= 12 ? wakeUpTime.hours === 12 ? '12' : wakeUpTime.hours - 12 : wakeUpTime.hours === 0 ? '12' : wakeUpTime.hours}:{String(wakeUpTime.minutes).padStart(2, '0')} {wakeUpTime.hours >= 12 ? 'PM' : 'AM'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSleepSetupComplete}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold transition-all cursor-pointer"
                            >
                                Continue 🌟
                            </motion.button>

                            <p className="text-xs text-slate-300 text-center font-semibold">
                                You can change this anytime in your profile settings
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
