import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogIn, Mail, Lock, Eye, EyeOff, Flame, Sparkles, Moon, Sun } from 'lucide-react'

// 3D Fire Particle System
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
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.offsetWidth
        this.y = canvas.offsetHeight + Math.random() * 40
        this.size = Math.random() * 6 + 2
        this.speedY = -(Math.random() * 3 + 1.5)
        this.speedX = (Math.random() - 0.5) * 2
        this.opacity = Math.random() * 0.8 + 0.2
        this.life = 1
        this.decay = Math.random() * 0.015 + 0.005
        // 3D depth
        this.z = Math.random() * 100
        this.scale = 1 - this.z / 200
        // Color: orange/red/yellow fire spectrum
        const colors = [
          [255, 100, 0],
          [255, 160, 0],
          [255, 200, 50],
          [255, 60, 0],
          [255, 220, 100],
          [200, 40, 0],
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
        // 3D wobble
        this.speedX += (Math.random() - 0.5) * 0.15
        if (this.life <= 0) this.reset()
      }
      draw(ctx) {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotateAngle)
        ctx.scale(this.scale, this.scale)
        ctx.globalAlpha = this.opacity
        // Glowing fire particle
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * 2)
        gradient.addColorStop(0, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, 1)`)
        gradient.addColorStop(0.4, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, 0.6)`)
        gradient.addColorStop(1, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, 0)`)
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(0, 0, this.size * 2, 0, Math.PI * 2)
        ctx.fill()
        // Inner bright core
        ctx.fillStyle = `rgba(255, 255, 200, ${this.opacity * 0.8})`
        ctx.beginPath()
        ctx.arc(0, 0, this.size * 0.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    // Ember sparks
    class Ember {
      constructor() {
        this.reset()
      }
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
        // Trail
        this.trail.forEach((t, i) => {
          ctx.globalAlpha = t.opacity * 0.3 * (i / this.trail.length)
          ctx.fillStyle = '#ff6a00'
          ctx.beginPath()
          ctx.arc(t.x, t.y, this.size * 0.5, 0, Math.PI * 2)
          ctx.fill()
        })
        // Main spark
        ctx.globalAlpha = this.life
        ctx.fillStyle = '#ffdd44'
        ctx.shadowColor = '#ff6a00'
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

export default function LoginPage({ onNavigate, onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    setIsLoading(true)
    setError('')

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('haven_users') || '[]')
      const user = users.find(u => u.email === email && u.password === password)

      setIsLoading(false)

      if (user) {
        // Check if user has sleep schedule
        const hasSleepSchedule = localStorage.getItem(`haven_sleep_schedule_${user.email}`)
        
        if (!hasSleepSchedule) {
          // Load user's existing sleep schedule if available
          const saved = localStorage.getItem(`haven_sleep_schedule_${user.email}`)
          if (saved) {
            const { sleepStart: ss, wakeUpTime: wt } = JSON.parse(saved)
            setSleepStart(ss)
            setWakeUpTime(wt)
          }
          setPendingUser(user)
          setShowSleepSetup(true)
        } else {
          onLogin(user)
        }
      } else {
        setError('Invalid email or password')
      }
    }, 1500)
  }

  const handleSleepSetupComplete = () => {
    if (!pendingUser) return
    
    // Save sleep schedule for the user
    localStorage.setItem(`haven_sleep_schedule_${pendingUser.email}`, JSON.stringify({
      sleepStart,
      wakeUpTime
    }))
    
    // Login the user
    onLogin(pendingUser)
    setShowSleepSetup(false)
  }

  return (
    <motion.div
      key="login"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[80vh] flex items-center justify-center relative overflow-hidden"
    >
      {/* 3D Fire Background */}
      <FireParticles />

      {/* Ambient glow spots */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-t from-orange-500/20 via-red-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[200px] h-[200px] bg-orange-400/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-1/4 w-[200px] h-[200px] bg-red-400/15 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Login Card */}
      <motion.div
        initial={{ y: 60, opacity: 0, rotateX: -15 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="glass rounded-3xl p-8 shadow-2xl border border-orange-200/30 backdrop-blur-xl relative overflow-hidden">
          {/* Fire glow at top */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-gradient-to-b from-orange-400/30 to-transparent rounded-full blur-2xl" />

          {/* Header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8 relative z-10"
          >
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 20px rgba(255,106,0,0.3)',
                  '0 0 40px rgba(255,106,0,0.5)',
                  '0 0 20px rgba(255,106,0,0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-400 via-red-500 to-amber-500 flex items-center justify-center"
            >
              <Flame className="w-8 h-8 text-white" />
            </motion.div>
            <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-amber-500 bg-clip-text text-transparent">
                Welcome Back
              </span>
            </h2>
            <p className="text-slate-400 text-sm">Sign in to your Haven</p>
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
          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            {/* Email */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Email
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-orange-400 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 focus:border-orange-400/50 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-sm placeholder:text-slate-400"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400/0 via-orange-400/0 to-orange-400/0 group-focus-within:from-orange-400/5 group-focus-within:via-red-400/5 group-focus-within:to-amber-400/5 transition-all pointer-events-none" />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-orange-400 transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white/10 border border-white/20 focus:border-orange-400/50 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all text-sm placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-400 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400/0 via-orange-400/0 to-orange-400/0 group-focus-within:from-orange-400/5 group-focus-within:via-red-400/5 group-focus-within:to-amber-400/5 transition-all pointer-events-none" />
              </div>
            </motion.div>

            {/* Forgot password */}
            <div className="flex justify-end">
              <button type="button" className="text-xs text-orange-400 hover:text-orange-300 transition-colors cursor-pointer" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Forgot password?
              </button>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl font-semibold text-white relative overflow-hidden cursor-pointer disabled:opacity-70 group"
              style={{
                background: 'linear-gradient(135deg, #ff6a00, #ee0979, #ff6a00)',
                backgroundSize: '200% 200%',
                animation: 'gradient-shift 3s ease infinite',
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              {/* Fire glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 via-red-500 to-amber-400 opacity-0 group-hover:opacity-30 blur-xl transition-opacity" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </span>
            </motion.button>
          </form>

          {/* Register link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-center mt-6 relative z-10"
          >
            <p className="text-sm text-slate-400">
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate('register')}
                className="text-orange-400 hover:text-orange-300 font-semibold transition-colors cursor-pointer"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Register here 🔥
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
              className="glass rounded-3xl p-8 max-w-md w-full space-y-6 border border-orange-300/50"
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
                className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold transition-all cursor-pointer"
              >
                Continue 🔥
              </motion.button>

              <p className="text-xs text-slate-400 text-center">
                You can change this anytime in your profile settings
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
