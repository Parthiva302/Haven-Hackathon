import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Heart, Sparkles, BarChart3, LogOut, Edit3, Save, Camera, Shield, Star, Flame, Calendar, MapPin, Phone, Globe, Award, Zap, TrendingUp, Clock, Users, Plus, Trash2, AlertCircle, CheckCircle, Moon, Sun, Edit2, Send, Music } from 'lucide-react'

// 3D Floating Orb Background for Profile
function ProfileOrbs() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        let animationId

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio
            canvas.height = canvas.offsetHeight * window.devicePixelRatio
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
        }
        resize()
        window.addEventListener('resize', resize)

        const orbs = Array.from({ length: 15 }, () => ({
            x: Math.random() * canvas.offsetWidth,
            y: Math.random() * canvas.offsetHeight,
            size: Math.random() * 30 + 10,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            hue: Math.random() * 360,
            opacity: Math.random() * 0.3 + 0.1,
            phase: Math.random() * Math.PI * 2,
        }))

        function animate() {
            ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)
            const time = Date.now() / 1000

            orbs.forEach(orb => {
                orb.x += orb.speedX
                orb.y += orb.speedY
                orb.x += Math.sin(time + orb.phase) * 0.3
                orb.y += Math.cos(time + orb.phase) * 0.3

                if (orb.x < -50) orb.x = canvas.offsetWidth + 50
                if (orb.x > canvas.offsetWidth + 50) orb.x = -50
                if (orb.y < -50) orb.y = canvas.offsetHeight + 50
                if (orb.y > canvas.offsetHeight + 50) orb.y = -50

                const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.size)
                gradient.addColorStop(0, `hsla(${orb.hue}, 80%, 65%, ${orb.opacity})`)
                gradient.addColorStop(1, `hsla(${orb.hue}, 80%, 65%, 0)`)
                ctx.fillStyle = gradient
                ctx.beginPath()
                ctx.arc(orb.x, orb.y, orb.size, 0, Math.PI * 2)
                ctx.fill()
            })

            animationId = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            cancelAnimationFrame(animationId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60" style={{ zIndex: 0 }} />
}

const statCards = [
    { label: 'Mood Check-ins', value: '24', icon: Heart, gradient: 'from-rose-400 to-pink-500', shadow: 'shadow-rose-300/30', ring: 'ring-rose-200' },
    { label: 'Gratitude Notes', value: '18', icon: Sparkles, gradient: 'from-amber-400 to-orange-500', shadow: 'shadow-amber-300/30', ring: 'ring-amber-200' },
    { label: 'Breathing Sessions', value: '31', icon: BarChart3, gradient: 'from-sky-400 to-cyan-500', shadow: 'shadow-sky-300/30', ring: 'ring-sky-200' },
    { label: 'Days Active', value: '12', icon: Flame, gradient: 'from-purple-400 to-violet-500', shadow: 'shadow-purple-300/30', ring: 'ring-purple-200' },
    { label: 'Streak', value: '7🔥', icon: Zap, gradient: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-300/30', ring: 'ring-emerald-200' },
    { label: 'Total Hours', value: '4.5', icon: Clock, gradient: 'from-indigo-400 to-blue-500', shadow: 'shadow-indigo-300/30', ring: 'ring-indigo-200' },
]

const achievements = [
    { emoji: '🔥', title: 'First Flame', desc: 'Completed first check-in', color: 'from-orange-100 to-red-100', borderColor: 'border-orange-200', minLevel: 1 },
    { emoji: '🌊', title: 'Calm Ocean', desc: '5 breathing sessions', color: 'from-blue-100 to-cyan-100', borderColor: 'border-blue-200', minLevel: 2 },
    { emoji: '✨', title: 'Gratitude Star', desc: '10 gratitude notes', color: 'from-amber-100 to-yellow-100', borderColor: 'border-amber-200', minLevel: 2 },
    { emoji: '🌙', title: 'Night Owl', desc: 'Used Haven after midnight', color: 'from-indigo-100 to-purple-100', borderColor: 'border-indigo-200', minLevel: 3 },
    { emoji: '🎯', title: 'Streak Master', desc: '7-day streak', color: 'from-emerald-100 to-teal-100', borderColor: 'border-emerald-200', minLevel: 3 },
    { emoji: '💜', title: 'Haven Lover', desc: 'Explored all features', color: 'from-violet-100 to-fuchsia-100', borderColor: 'border-violet-200', minLevel: 4 },
    { emoji: '🦋', title: 'Transformation', desc: 'Logged 30 moods', color: 'from-pink-100 to-rose-100', borderColor: 'border-pink-200', minLevel: 4 },
    { emoji: '🌈', title: 'Full Spectrum', desc: 'Felt all 6 core emotions', color: 'from-sky-100 to-blue-100', borderColor: 'border-sky-200', minLevel: 5 },
]

// Calculate points needed per level (increases exponentially)
const getPointsForLevel = (level) => {
    return level * level * 50; // Level 1: 50, Level 2: 200, Level 3: 450, etc.
}

// Calculate level from total points
const calculateLevel = (totalPoints) => {
    let level = 1
    let cumulativePoints = 0
    
    while (cumulativePoints + getPointsForLevel(level) <= totalPoints) {
        cumulativePoints += getPointsForLevel(level)
        level++
    }
    
    return { level, nextLevelPoints: getPointsForLevel(level), currentLevelPoints: cumulativePoints, progressToNext: totalPoints - cumulativePoints }
}

export default function ProfilePage({ user, onNavigate, onLogout }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editName, setEditName] = useState(user?.name || 'User')
    const [editBio, setEditBio] = useState(user?.bio || 'Finding my peace, one breath at a time 🌿')
    const [editDob, setEditDob] = useState(user?.dob || '2000-01-15')
    const [editPhone, setEditPhone] = useState(user?.phone || '+91 98765 43210')
    const [editLocation, setEditLocation] = useState(user?.location || 'Mumbai, India')
    const [saved, setSaved] = useState(false)

    // Sync editName with user.name when user changes
    useEffect(() => {
        if (user?.name) {
            setEditName(user.name)
        }
    }, [user?.name])
    
    // Initialize user level and points
    const [userTotalPoints, setUserTotalPoints] = useState(() => {
        const savedUser = JSON.parse(localStorage.getItem('haven_user') || 'null')
        return savedUser?.points || user?.points || 0
    })
    
    const levelData = calculateLevel(userTotalPoints)
    const userLevel = levelData.level
    const userPoints = userTotalPoints
    const [activeSettingsTab, setActiveSettingsTab] = useState('personal')

    // ===== NEW STATE: SLEEP SCHEDULE =====
    const [sleepStart, setSleepStart] = useState(() => {
        const saved = localStorage.getItem('haven_sleep_start')
        return saved ? JSON.parse(saved) : { hours: 22, minutes: 0 }
    })
    const [wakeUpTime, setWakeUpTime] = useState(() => {
        const saved = localStorage.getItem('haven_wake_up_time')
        return saved ? JSON.parse(saved) : { hours: 7, minutes: 0 }
    })
    const [isSleeping, setIsSleeping] = useState(false)

    // ===== NEW STATE: TRUSTED CONTACTS (FRIENDS) =====
    const [friends, setFriends] = useState(() => {
        const saved = localStorage.getItem('haven_trusted_contacts')
        return saved ? JSON.parse(saved) : [
            { id: 1, name: 'Friend 1', email: 'friend1@example.com', phone: '+91 98765 43210', status: 'active', lastCheckIn: new Date().toISOString() },
        ]
    })
    // ===== NEW STATE: SHARED SONGS =====
    const [songsByFriend, setSongsByFriend] = useState(() => {
        const saved = localStorage.getItem('haven_shared_songs')
        return saved ? JSON.parse(saved) : {}
    })
    const [showAddFriend, setShowAddFriend] = useState(false)
    const [newFriendName, setNewFriendName] = useState('')
    const [newFriendEmail, setNewFriendEmail] = useState('')
    const [newFriendPhone, setNewFriendPhone] = useState('')
    const [editingFriendId, setEditingFriendId] = useState(null)
    const [editingFriendData, setEditingFriendData] = useState({})
    const [showSleepWarning, setShowSleepWarning] = useState(false)

    // ===== NEW STATE: EMERGENCY SUPPORT =====
    const [showEmergencyConfirm, setShowEmergencyConfirm] = useState(false)
    const [selectedFriendsForEmergency, setSelectedFriendsForEmergency] = useState(new Set())

    // ===== NEW STATE: LOGOUT FEEDBACK =====
    const [showLogoutFeedback, setShowLogoutFeedback] = useState(false)
    const [feedbackText, setFeedbackText] = useState('')
    const [selectedReason, setSelectedReason] = useState('')

    // New state for photo and reminders
    const fileInputRef = useRef(null)
    const [photo, setPhoto] = useState(() => localStorage.getItem('haven_user_photo') || user?.photo || null)
    const [reminders, setReminders] = useState(() => {
        const saved = localStorage.getItem('haven_reminders')
        return saved ? JSON.parse(saved) : [
            { id: 1, text: 'Drink water', active: true },
            { id: 2, text: 'Take a deep breath', active: true },
            { id: 3, text: 'Journal thoughts', active: false }
        ]
    })

    // Save reminders to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('haven_reminders', JSON.stringify(reminders))
    }, [reminders])

    // Update user points in localStorage whenever they change
    useEffect(() => {
        const savedUser = JSON.parse(localStorage.getItem('haven_user') || 'null')
        if (savedUser) {
            savedUser.points = userTotalPoints
            localStorage.setItem('haven_user', JSON.stringify(savedUser))
        }
    }, [userTotalPoints])

    // Function to add points to user
    const addPoints = (points, reason = '') => {
        setUserTotalPoints(prev => {
            const newPoints = prev + points
            // Update user in localStorage
            const savedUser = JSON.parse(localStorage.getItem('haven_user') || 'null')
            if (savedUser) {
                savedUser.points = newPoints
                localStorage.setItem('haven_user', JSON.stringify(savedUser))
            }
            return newPoints
        })
        
        // Show confirmation toast
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    // ===== SLEEP SCHEDULE EFFECTS =====
    useEffect(() => {
        localStorage.setItem('haven_sleep_start', JSON.stringify(sleepStart))
        localStorage.setItem('haven_wake_up_time', JSON.stringify(wakeUpTime))
    }, [sleepStart, wakeUpTime])

    useEffect(() => {
        const checkSleepStatus = () => {
            const now = new Date()
            const currentTime = now.getHours() * 60 + now.getMinutes()
            const sleepStartMinutes = sleepStart.hours * 60 + sleepStart.minutes
            const wakeUpMinutes = wakeUpTime.hours * 60 + wakeUpTime.minutes

            if (wakeUpMinutes > sleepStartMinutes) {
                setIsSleeping(currentTime >= sleepStartMinutes && currentTime < wakeUpMinutes)
            } else {
                setIsSleeping(currentTime >= sleepStartMinutes || currentTime < wakeUpMinutes)
            }
        }

        checkSleepStatus()
        const interval = setInterval(checkSleepStatus, 60000)
        return () => clearInterval(interval)
    }, [sleepStart, wakeUpTime])

    // ===== FRIENDS DATA EFFECTS =====
    useEffect(() => {
        localStorage.setItem('haven_trusted_contacts', JSON.stringify(friends))
    }, [friends])

    // Persist shared songs
    useEffect(() => {
        localStorage.setItem('haven_shared_songs', JSON.stringify(songsByFriend))
    }, [songsByFriend])

    // Utility: extract YouTube video ID
    const extractYouTubeId = (url) => {
        if (!url) return null
        const patterns = [
            /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([\w-]{11})/, // youtube.com/watch?v=ID
            /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([\w-]{11})/, // youtu.be/ID
            /(?:https?:\/\/)?(?:www\.)?youtube\.com\/embed\/([\w-]{11})/ // embed
        ]
        for (const p of patterns) {
            const m = url.match(p)
            if (m && m[1]) return m[1]
        }
        // Fallback: try to find v= param
        try {
            const urlObj = new URL(url, window.location.origin)
            return urlObj.searchParams.get('v')
        } catch (e) {
            return null
        }
    }

    const handleSendSong = (friendId) => {
        const link = prompt('Paste YouTube link to share a song:')
        if (!link) return
        const id = extractYouTubeId(link)
        if (!id) {
            alert('Could not extract YouTube ID. Please provide a full YouTube link.')
            return
        }
        const song = { id: Date.now(), youtubeId: id, url: link, addedAt: new Date().toISOString() }
        setSongsByFriend(prev => {
            const next = { ...prev }
            next[friendId] = next[friendId] ? [...next[friendId], song] : [song]
            return next
        })
        setSaved(true)
        setTimeout(() => setSaved(false), 1800)
    }

    const handleMessageFriend = (friend) => {
        try {
            localStorage.setItem('haven_active_chat_friend', JSON.stringify({ id: friend.id, name: friend.name }))
        } catch (e) {}
        if (onNavigate) onNavigate('chat')
    }

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                const base64String = reader.result
                setPhoto(base64String)
                localStorage.setItem('haven_user_photo', base64String)
                // Simulate save toast
                setSaved(true)
                setTimeout(() => setSaved(false), 2000)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleRemovePhoto = () => {
        setPhoto(null)
        localStorage.removeItem('haven_user_photo')
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const toggleReminder = (id) => {
        setReminders(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r))
    }

    const deleteReminder = (id) => {
        setReminders(prev => prev.filter(r => r.id !== id))
    }

    const addReminder = (text) => {
        const newReminder = { id: Date.now(), text, active: true }
        setReminders(prev => [...prev, newReminder])
    }

    const handleSave = () => {
        setIsEditing(false)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const handleLogoutClick = () => {
        setShowLogoutFeedback(true)
    }

    const submitFeedbackAndLogout = () => {
        // Save feedback to localStorage
        const feedbackData = {
            timestamp: new Date().toLocaleString(),
            email: user?.email || 'unknown',
            reason: selectedReason,
            feedback: feedbackText,
        }
        const existingFeedback = JSON.parse(localStorage.getItem('haven_logout_feedback') || '[]')
        existingFeedback.push(feedbackData)
        localStorage.setItem('haven_logout_feedback', JSON.stringify(existingFeedback))
        
        // Log and logout
        console.log('📝 Feedback submitted:', feedbackData)
        setShowLogoutFeedback(false)
        setFeedbackText('')
        setSelectedReason('')
        onLogout()
        onNavigate('home')
    }

    // ===== FRIENDS MANAGEMENT HANDLERS =====
    const addFriend = () => {
        if (!newFriendName.trim() || !newFriendEmail.trim()) {
            alert('Please enter friend name and email')
            return
        }
        const newFriend = {
            id: Date.now(),
            name: newFriendName,
            email: newFriendEmail,
            phone: newFriendPhone,
            status: 'offline',
            lastCheckIn: new Date().toISOString(),
        }
        setFriends([...friends, newFriend])
        setNewFriendName('')
        setNewFriendEmail('')
        setNewFriendPhone('')
        setShowAddFriend(false)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const deleteFriend = (id) => {
        setFriends(friends.filter(f => f.id !== id))
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const updateFriend = (id, updates) => {
        setFriends(friends.map(f => f.id === id ? { ...f, ...updates } : f))
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    // ===== EMERGENCY SUPPORT HANDLERS =====
    const toggleFriendForEmergency = (friendId) => {
        const newSelected = new Set(selectedFriendsForEmergency)
        if (newSelected.has(friendId)) {
            newSelected.delete(friendId)
        } else {
            newSelected.add(friendId)
        }
        setSelectedFriendsForEmergency(newSelected)
    }

    const sendEmergencySOS = () => {
        if (selectedFriendsForEmergency.size === 0) {
            alert('Please select at least one friend to contact')
            return
        }

        const selectedFriendsList = friends.filter(f => selectedFriendsForEmergency.has(f.id))
        const timestamp = new Date().toLocaleString()
        const emergencyLog = {
            id: Date.now(),
            timestamp,
            friendsNotified: selectedFriendsList.map(f => ({ name: f.name, email: f.email })),
            message: 'Emergency support requested - Need help right now! 🆘',
        }

        // Log emergency event (in a real app, this would go to backend)
        const existingLogs = JSON.parse(localStorage.getItem('haven_emergency_logs') || '[]')
        existingLogs.push(emergencyLog)
        localStorage.setItem('haven_emergency_logs', JSON.stringify(existingLogs))

        // Simulate sending notifications
        selectedFriendsList.forEach(friend => {
            console.log(`📧 Emergency notification sent to ${friend.name} (${friend.email})`)
        })

        setShowEmergencyConfirm(false)
        setSelectedFriendsForEmergency(new Set())
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)

        alert(`🆘 Emergency support request sent to ${selectedFriendsList.length} friend${selectedFriendsList.length > 1 ? 's' : ''}!`)
    }

    // ===== UPDATE SLEEP TIME HANDLER WITH VALIDATION =====
    const calculateSleepDuration = (start, wake) => {
        let startMinutes = start.hours * 60 + start.minutes
        let wakeMinutes = wake.hours * 60 + wake.minutes

        let duration
        if (wakeMinutes > startMinutes) {
            duration = wakeMinutes - startMinutes
        } else {
            // Sleep spans midnight
            duration = (24 * 60) - startMinutes + wakeMinutes
        }
        return duration / 60 // Return in hours
    }

    const updateSleepTime = (field, value) => {
        let newStart = sleepStart
        let newWake = wakeUpTime

        if (field === 'sleepStart') {
            setSleepStart(value)
            newStart = value
        } else if (field === 'wakeUp') {
            setWakeUpTime(value)
            newWake = value
        }

        // Calculate sleep duration and show warning if insufficient
        const sleepDuration = calculateSleepDuration(newStart, newWake)
        if (sleepDuration < 5) {
            setShowSleepWarning(true)
        }
    }

    // ===== FRIEND EDIT HANDLERS =====
    const startEditFriend = (friend) => {
        setEditingFriendId(friend.id)
        setEditingFriendData({
            name: friend.name,
            email: friend.email,
            phone: friend.phone,
        })
    }

    const saveEditFriend = (friendId) => {
        if (!editingFriendData.name.trim() || !editingFriendData.email.trim()) {
            alert('Please enter friend name and email')
            return
        }
        updateFriend(friendId, {
            name: editingFriendData.name,
            email: editingFriendData.email,
            phone: editingFriendData.phone,
        })
        setEditingFriendId(null)
        setEditingFriendData({})
    }

    const cancelEditFriend = () => {
        setEditingFriendId(null)
        setEditingFriendData({})
    }

    const settingsTabs = [
        { id: 'personal', label: 'Personal', icon: User },
        { id: 'wellness', label: 'Wellness', icon: Heart },
        { id: 'friends', label: 'Friends', icon: Users },
        { id: 'privacy', label: 'Privacy', icon: Shield },
    ]

    return (
        <motion.div
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8 pb-8 relative"
        >
            {/* 3D Orb Background */}
            <ProfileOrbs />

            {/* ===== PROFILE HEADER CARD ===== */}
            <motion.div
                initial={{ y: 40, opacity: 0, rotateX: -12 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
                className="relative z-10"
            >
                {/* Decorative blurs */}
                <div className="absolute -top-10 -left-10 w-44 h-44 bg-gradient-to-br from-lavender-300/40 to-sage-300/40 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-gradient-to-br from-amber-300/30 to-rose-300/30 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-sky-200/20 to-violet-200/20 rounded-full blur-3xl pointer-events-none" />

                <div className="glass rounded-3xl overflow-hidden relative">
                    {/* Gradient banner */}
                    <div className="h-36 bg-gradient-to-r from-sage-400 via-lavender-400 via-50% to-amber-400 relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        {/* Animated pattern overlay */}
                        <div className="absolute inset-0 opacity-20"
                            style={{
                                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                                animation: 'gradient-shift 8s ease infinite',
                                backgroundSize: '200% 200%',
                            }}
                        />
                        {/* Floating sparkles in banner */}
                        {[...Array(6)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [0, -15, 0],
                                    opacity: [0.3, 0.8, 0.3],
                                    scale: [0.8, 1.2, 0.8],
                                }}
                                transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
                                className="absolute text-white/60 text-sm"
                                style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 20}%` }}
                            >
                                ✦
                            </motion.div>
                        ))}
                    </div>

                    <div className="px-8 pb-8 -mt-14 relative z-10">
                        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
                            {/* Avatar */}
                            <motion.div
                                whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5 }}
                                className="relative group"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                <motion.div
                                    animate={{
                                        boxShadow: [
                                            '0 0 20px rgba(139,92,246,0.3), 0 0 40px rgba(86,132,86,0.2)',
                                            '0 0 30px rgba(139,92,246,0.5), 0 0 60px rgba(86,132,86,0.3)',
                                            '0 0 20px rgba(139,92,246,0.3), 0 0 40px rgba(86,132,86,0.2)',
                                        ],
                                    }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="w-32 h-32 rounded-3xl bg-gradient-to-br from-sage-400 via-lavender-400 to-amber-400 p-1 relative overflow-hidden"
                                >
                                    {photo ? (
                                        <img src={photo} alt="Profile" className="w-full h-full rounded-[20px] object-cover bg-white" />
                                    ) : (
                                        <div className="w-full h-full rounded-[20px] bg-white/95 flex items-center justify-center text-5xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                            {user?.name ? (
                                                <span className="bg-gradient-to-br from-sage-500 via-lavender-500 to-amber-500 bg-clip-text text-transparent">
                                                    {user.name.charAt(0).toUpperCase()}
                                                </span>
                                            ) : '👤'}
                                        </div>
                                    )}
                                </motion.div>

                                {/* Photo Controls */}
                                <div className="absolute inset-0 rounded-3xl bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 z-20">
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => fileInputRef.current?.click()}
                                        className="w-10 h-10 rounded-full bg-gradient-to-br from-lavender-500 to-sage-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                                        title="Edit photo"
                                    >
                                        <Camera className="w-5 h-5" />
                                    </motion.button>
                                    {photo && (
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={handleRemovePhoto}
                                            className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-rose-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                                            title="Remove photo"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </motion.button>
                                    )}
                                </div>

                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                />
                                {/* Online indicator */}
                                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-400 border-2 border-white shadow-sm z-30">
                                    <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-50" />
                                </div>
                            </motion.div>

                            {/* Name & Info Section */}
                            <div className="flex-1 text-center sm:text-left pb-2">
                                {isEditing ? (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                                        <input
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            className="text-2xl font-bold bg-transparent border-b-2 border-lavender-400 outline-none w-full"
                                            style={{ fontFamily: 'Poppins, sans-serif' }}
                                        />
                                        <textarea
                                            value={editBio}
                                            onChange={(e) => setEditBio(e.target.value)}
                                            className="text-sm text-slate-400 bg-transparent border-b border-slate-200 outline-none w-full resize-none"
                                            rows={2}
                                        />
                                        <motion.button
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleSave}
                                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sage-500 via-lavender-500 to-amber-500 text-white text-sm font-medium shadow-lg cursor-pointer"
                                        >
                                            <Save className="w-4 h-4" />
                                            Save Changes
                                        </motion.button>
                                    </motion.div>
                                ) : (
                                    <>
                                        <div className="flex flex-col sm:flex-row gap-6 justify-between items-end">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 justify-center sm:justify-start mb-3 flex-wrap">
                                                    <motion.h2
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="text-3xl sm:text-5xl font-bold leading-tight break-words"
                                                        style={{ fontFamily: 'Poppins, sans-serif' }}
                                                    >
                                                        <motion.span
                                                            animate={{
                                                                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                                                            }}
                                                            transition={{ duration: 3, repeat: Infinity }}
                                                            className="inline-block bg-gradient-to-r from-sage-500 via-lavender-600 to-amber-500 bg-clip-text text-transparent"
                                                            style={{ backgroundSize: '200% 200%' }}
                                                        >
                                                            {editName || user?.name || 'User'}
                                                        </motion.span>
                                                    </motion.h2>
                                                    <motion.button
                                                        whileHover={{ scale: 1.2, rotate: 15 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        onClick={() => setIsEditing(true)}
                                                        className="p-2 rounded-xl hover:bg-lavender-100/50 transition-colors cursor-pointer group mt-1"
                                                    >
                                                        <Edit3 className="w-5 h-5 text-lavender-500 group-hover:text-lavender-600 transition-colors" />
                                                    </motion.button>
                                                </div>
                                                <div className="flex items-center gap-2 justify-center sm:justify-start text-slate-700 text-sm mt-3 font-semibold">
                                                    <Mail className="w-4 h-4 text-sage-600 flex-shrink-0" />
                                                    <span className="break-all">{user?.email || 'user@haven.app'}</span>
                                                </div>
                                                <p className="text-sm text-slate-600 mt-3 italic text-center sm:text-left leading-relaxed font-medium">{editBio}</p>

                                                {/* Quick info tags */}
                                                <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-rose-100 to-pink-100 text-rose-600 text-xs font-medium">
                                                        <Calendar className="w-3 h-3" /> {new Date(editDob).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-sky-100 to-blue-100 text-sky-600 text-xs font-medium">
                                                        <MapPin className="w-3 h-3" /> {editLocation}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-600 text-xs font-medium">
                                                        <Award className="w-3 h-3" /> Level {userLevel}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-600 text-xs font-medium">
                                                        <Sparkles className="w-3 h-3" /> {userTotalPoints} Points
                                                    </span>
                                                </div>

                                                {/* Level Progress Bar */}
                                                <div className="mt-4 w-full max-w-md">
                                                    <div className="text-xs font-semibold text-slate-600 mb-2 flex justify-between">
                                                        <span>Next Level Progress</span>
                                                        <span>{levelData.progressToNext} / {levelData.nextLevelPoints} pts</span>
                                                    </div>
                                                    <div className="w-full h-2 bg-slate-300/30 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${(levelData.progressToNext / levelData.nextLevelPoints) * 100}%` }}
                                                            transition={{ duration: 0.8 }}
                                                            className="h-full bg-gradient-to-r from-emerald-400 to-teal-500"
                                                        />
                                                    </div>
                                                </div>

                                                {/* Quick Actions to Earn Points */}
                                                <div className="mt-4 space-y-2">
                                                    <button
                                                        onClick={() => {
                                                            addPoints(10)
                                                            alert('✅ +10 points for mood check-in!')
                                                        }}
                                                        className="w-full text-left text-xs px-3 py-2 rounded-lg bg-gradient-to-r from-rose-100 to-pink-100 hover:from-rose-200 hover:to-pink-200 text-rose-700 font-medium transition-all cursor-pointer"
                                                    >
                                                        💓 Complete Mood Check-in (+10 pts)
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            addPoints(15)
                                                            alert('✅ +15 points for breathing exercise!')
                                                        }}
                                                        className="w-full text-left text-xs px-3 py-2 rounded-lg bg-gradient-to-r from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200 text-blue-700 font-medium transition-all cursor-pointer"
                                                    >
                                                        🌬️ Complete Breathing Session (+15 pts)
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Active Reminders Card */}
                                            <motion.div 
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.2 }}
                                                className="w-full sm:w-72 bg-white/40 rounded-2xl p-4 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-md transition-all"
                                            >
                                                <div className="flex items-center gap-2 mb-3 text-slate-600 font-semibold text-xs uppercase tracking-wider">
                                                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                                                    Active Reminders
                                                </div>
                                                <div className="space-y-2">
                                                    {reminders.map(rem => (
                                                        <div key={rem.id} className="flex items-center gap-2 text-sm group">
                                                            <button
                                                                onClick={() => toggleReminder(rem.id)}
                                                                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${rem.active ? 'bg-emerald-400 border-emerald-400 text-white' : 'border-slate-300'}`}
                                                            >
                                                                {rem.active && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><Zap className="w-2.5 h-2.5" /></motion.div>}
                                                            </button>
                                                            <span className={`${rem.active ? 'text-slate-400 line-through' : 'text-slate-600'}`}>{rem.text}</span>
                                                            <button onClick={() => deleteReminder(rem.id)} className="ml-auto opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400 transition-opacity">
                                                                ×
                                                            </button>
                                                        </div>
                                                    ))}
                                                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100">
                                                        <input
                                                            className="bg-transparent text-xs w-full outline-none placeholder:text-slate-400"
                                                            placeholder="Add reminder..."
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' && e.target.value.trim()) {
                                                                    addReminder(e.target.value)
                                                                    e.target.value = ''
                                                                }
                                                            }}
                                                        />
                                                        <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">↵</span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Saved toast */}
                    <AnimatePresence>
                        {saved && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                                className="absolute top-4 right-4 flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-sage-500 to-lavender-500 text-white text-sm font-medium shadow-xl z-20"
                            >
                                <Sparkles className="w-4 h-4" /> Profile saved!
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* ===== EMERGENCY SUPPORT SECTION ===== */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="relative z-10"
            >
                <motion.button
                    whileHover={{ scale: 1.02, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowEmergencyConfirm(!showEmergencyConfirm)}
                    className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-red-400 to-rose-500 hover:from-red-500 hover:to-rose-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                    <AlertCircle className="w-6 h-6" />
                    🆘 Request Support
                </motion.button>

                {/* Emergency Confirmation Modal */}
                <AnimatePresence>
                    {showEmergencyConfirm && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                            onClick={() => setShowEmergencyConfirm(false)}
                        >
                            <motion.div
                                onClick={(e) => e.stopPropagation()}
                                className="glass rounded-3xl p-6 max-w-md w-full space-y-4 border border-red-300"
                            >
                                <div className="flex items-center gap-3 text-red-600 mb-4">
                                    <AlertCircle className="w-8 h-8" />
                                    <h3 className="text-xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Request Support</h3>
                                </div>

                                <p className="text-sm text-slate-700 leading-relaxed">Select friends to notify. They will receive an urgent notification.</p>

                                {/* Friend Selection */}
                                <div className="space-y-2 max-h-48 overflow-y-auto">
                                    {friends.length === 0 ? (
                                        <p className="text-center text-slate-600 text-sm py-4 font-medium">Add friends first to request support</p>
                                    ) : (
                                        friends.map(friend => (
                                            <motion.div
                                                key={friend.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 cursor-pointer transition-colors border border-slate-200"
                                                onClick={() => toggleFriendForEmergency(friend.id)}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedFriendsForEmergency.has(friend.id)}
                                                    onChange={() => toggleFriendForEmergency(friend.id)}
                                                    className="w-4 h-4 cursor-pointer"
                                                />
                                                <div className="flex-1">
                                                    <p className="text-sm font-bold text-slate-800">{friend.name}</p>
                                                    <p className="text-xs text-slate-600 font-medium">{friend.email}</p>
                                                </div>
                                                {selectedFriendsForEmergency.has(friend.id) && (
                                                    <CheckCircle className="w-5 h-5 text-red-500" />
                                                )}
                                            </motion.div>
                                        ))
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-4 border-t border-slate-200">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setShowEmergencyConfirm(false)}
                                        className="flex-1 py-2 rounded-lg bg-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-300 transition-colors"
                                    >
                                        Cancel
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={sendEmergencySOS}
                                        disabled={selectedFriendsForEmergency.size === 0}
                                        className="flex-1 py-2 rounded-lg bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold text-sm hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1"
                                    >
                                        <Send className="w-4 h-4" /> Send SOS
                                    </motion.button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* ===== STATS GRID ===== */}
            <div className="relative z-10">
                <motion.h3
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 text-center"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                    ✦ Your Journey ✦
                </motion.h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {statCards.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ y: 40, opacity: 0, rotateY: -20 }}
                            animate={{ y: 0, opacity: 1, rotateY: 0 }}
                            transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            whileHover={{ y: -8, rotateY: 8, rotateX: -5, scale: 1.05 }}
                            style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                        >
                            <div className={`glass rounded-2xl p-5 text-center ${stat.shadow} hover:shadow-xl transition-all h-full border border-white/40 relative overflow-hidden group`}>
                                {/* Colour wash on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                                <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                                    <stat.icon className="w-7 h-7 text-white" />
                                </div>
                                <p className="text-3xl font-bold bg-gradient-to-br from-slate-700 to-slate-500 bg-clip-text text-transparent" style={{ fontFamily: 'Outfit, sans-serif' }}>{stat.value}</p>
                                <p className="text-[10px] text-slate-400 mt-1 font-medium">{stat.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* ===== DETAILED SETTINGS ===== */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="relative z-10"
            >
                <motion.h3
                    className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 text-center"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                    ✦ Profile Details ✦
                </motion.h3>

                {/* Settings tabs */}
                <div className="flex justify-center gap-2 mb-5">
                    {settingsTabs.map((tab) => (
                        <motion.button
                            key={tab.id}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveSettingsTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${activeSettingsTab === tab.id
                                ? 'bg-gradient-to-r from-sage-500 to-lavender-500 text-white shadow-lg'
                                : 'glass text-slate-400 hover:text-slate-600'
                                }`}
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                        >
                            <tab.icon className="w-3.5 h-3.5" />
                            {tab.label}
                        </motion.button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeSettingsTab === 'personal' && (
                        <motion.div
                            key="personal"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="glass rounded-3xl p-6 space-y-4"
                        >
                            {/* Personal details grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Full Name */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                        <User className="w-3 h-3 text-sage-500" /> Full Name
                                    </label>
                                    <input
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-white/60 to-sage-50/60 border border-sage-200/30 focus:border-sage-400 focus:ring-2 focus:ring-sage-200 outline-none text-sm transition-all"
                                    />
                                </div>

                                {/* Email */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                        <Mail className="w-3 h-3 text-lavender-500" /> Email
                                    </label>
                                    <input
                                        value={user?.email || 'user@haven.app'}
                                        readOnly
                                        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-white/60 to-lavender-50/60 border border-lavender-200/30 text-sm text-slate-400 cursor-not-allowed"
                                    />
                                </div>

                                {/* Date of Birth */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                        <Calendar className="w-3 h-3 text-rose-500" /> Date of Birth
                                    </label>
                                    <input
                                        type="date"
                                        value={editDob}
                                        onChange={(e) => setEditDob(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-white/60 to-rose-50/60 border border-rose-200/30 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm transition-all"
                                    />
                                </div>

                                {/* Phone */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                        <Phone className="w-3 h-3 text-sky-500" /> Phone
                                    </label>
                                    <input
                                        value={editPhone}
                                        onChange={(e) => setEditPhone(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-white/60 to-sky-50/60 border border-sky-200/30 focus:border-sky-400 focus:ring-2 focus:ring-sky-200 outline-none text-sm transition-all"
                                    />
                                </div>

                                {/* Location */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                        <MapPin className="w-3 h-3 text-emerald-500" /> Location
                                    </label>
                                    <input
                                        value={editLocation}
                                        onChange={(e) => setEditLocation(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-white/60 to-emerald-50/60 border border-emerald-200/30 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 outline-none text-sm transition-all"
                                    />
                                </div>
                            </div>

                            {/* Bio */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                    <Edit3 className="w-3 h-3 text-amber-500" /> Bio
                                </label>
                                <textarea
                                    value={editBio}
                                    onChange={(e) => setEditBio(e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-white/60 to-amber-50/60 border border-amber-200/30 focus:border-amber-400 focus:ring-2 focus:ring-amber-200 outline-none text-sm transition-all resize-none"
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSave}
                                className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-sage-500 via-lavender-500 to-amber-500 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                                style={{ fontFamily: 'Outfit, sans-serif' }}
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <Save className="w-4 h-4" /> Save All Changes
                                </span>
                            </motion.button>
                        </motion.div>
                    )}

                    {activeSettingsTab === 'wellness' && (
                        <motion.div
                            key="wellness"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="glass rounded-3xl p-6 space-y-4"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-rose-50/80 to-pink-50/80 border border-rose-200/30">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-md">
                                        <Heart className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: 'Outfit, sans-serif' }}>Daily Reminders</p>
                                        <p className="text-xs text-slate-400">Get gentle nudges for check-ins</p>
                                    </div>
                                    <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 text-white text-xs font-medium shadow-sm">On</div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-sky-50/80 to-cyan-50/80 border border-sky-200/30">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center shadow-md">
                                        <TrendingUp className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Weekly Insights</p>
                                        <p className="text-xs text-slate-600 font-medium">Summary of your emotional journey</p>
                                    </div>
                                    <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 text-white text-xs font-bold shadow-sm">On</div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50/80 to-orange-50/80 border border-amber-200/30">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md">
                                        <Clock className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Quiet Hours</p>
                                        <p className="text-xs text-slate-600 font-medium">10 PM – 7 AM · No notifications</p>
                                    </div>
                                    <div className="px-4 py-1.5 rounded-full bg-slate-300 text-slate-700 text-xs font-bold">Off</div>
                                </div>

                                {/* ===== SLEEP SCHEDULE ===== */}
                                <div className="mt-6 pt-6 border-t border-slate-200">
                                    <p className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        <Moon className="w-5 h-5 text-indigo-500" /> Sleep Schedule
                                    </p>
                                    <div className="space-y-4">
                                        <div className="glass rounded-2xl p-4 space-y-4">
                                            <div>
                                                <div className="flex items-center justify-between mb-2">
                                                    <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                                                        <Moon className="w-4 h-4 text-purple-500" /> Sleep Time
                                                    </label>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="time"
                                                        value={`${String(sleepStart.hours).padStart(2, '0')}:${String(sleepStart.minutes).padStart(2, '0')}`}
                                                        onChange={(e) => {
                                                            const [h, m] = e.target.value.split(':').map(Number)
                                                            updateSleepTime('sleepStart', { hours: h, minutes: m })
                                                        }}
                                                        className="flex-1 px-3 py-2 rounded-lg bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
                                                    />
                                                    <span className="px-3 py-2 rounded-lg bg-gradient-to-r from-purple-100 to-indigo-100 border border-purple-200 text-sm font-semibold text-purple-700 whitespace-nowrap">
                                                        {sleepStart.hours >= 12 ? sleepStart.hours === 12 ? '12' : sleepStart.hours - 12 : sleepStart.hours === 0 ? '12' : sleepStart.hours}:{String(sleepStart.minutes).padStart(2, '0')} {sleepStart.hours >= 12 ? 'PM' : 'AM'}
                                                    </span>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex items-center justify-between mb-2">
                                                    <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                                                        <Sun className="w-4 h-4 text-amber-500" /> Wake Up Time
                                                    </label>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="time"
                                                        value={`${String(wakeUpTime.hours).padStart(2, '0')}:${String(wakeUpTime.minutes).padStart(2, '0')}`}
                                                        onChange={(e) => {
                                                            const [h, m] = e.target.value.split(':').map(Number)
                                                            updateSleepTime('wakeUp', { hours: h, minutes: m })
                                                        }}
                                                        className="flex-1 px-3 py-2 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-sm focus:ring-2 focus:ring-amber-400 outline-none"
                                                    />
                                                    <span className="px-3 py-2 rounded-lg bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200 text-sm font-semibold text-amber-700 whitespace-nowrap">
                                                        {wakeUpTime.hours >= 12 ? wakeUpTime.hours === 12 ? '12' : wakeUpTime.hours - 12 : wakeUpTime.hours === 0 ? '12' : wakeUpTime.hours}:{String(wakeUpTime.minutes).padStart(2, '0')} {wakeUpTime.hours >= 12 ? 'PM' : 'AM'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Sleep Duration Display */}
                                            <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-slate-100 to-slate-50 border border-slate-200">
                                                <p className="text-xs font-semibold text-slate-600 mb-2">Sleep Duration</p>
                                                <p className="text-lg font-bold text-slate-700">{calculateSleepDuration(sleepStart, wakeUpTime).toFixed(1)} hours</p>
                                                {calculateSleepDuration(sleepStart, wakeUpTime) >= 5 && calculateSleepDuration(sleepStart, wakeUpTime) <= 8 ? (
                                                    <p className="text-xs text-emerald-600 mt-1">✅ Healthy sleep duration</p>
                                                ) : calculateSleepDuration(sleepStart, wakeUpTime) < 5 ? (
                                                    <p className="text-xs text-red-600 mt-1">⚠️ Below recommended 5-6 hours</p>
                                                ) : (
                                                    <p className="text-xs text-amber-600 mt-1">ℹ️ Above 8 hours - may cause grogginess</p>
                                                )}
                                            </div>

                                            {isSleeping && (
                                                <div className="mt-3 p-3 rounded-xl bg-gradient-to-r from-purple-100 to-indigo-100 border border-purple-200 flex items-center gap-2 text-xs text-purple-700">
                                                    <Moon className="w-4 h-4" /> Currently in sleep mode - Inactivity alerts disabled 😴
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeSettingsTab === 'friends' && (
                        <motion.div
                            key="friends"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="glass rounded-3xl p-6 space-y-6"
                        >
                            {/* Friends Header & Add Button */}
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h4 className="text-lg font-bold text-slate-700" style={{ fontFamily: 'Outfit, sans-serif' }}>Trusted Contacts</h4>
                                    <p className="text-xs text-slate-400 mt-1">Build your safety network</p>
                                    <p className="text-xs text-slate-400 mt-2">HeartLink helps you stay emotionally connected through words, music, and friendships.</p>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowAddFriend(!showAddFriend)}
                                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 text-white flex items-center justify-center shadow-md hover:shadow-lg transition-all"
                                >
                                    {showAddFriend ? '✕' : <Plus className="w-5 h-5" />}
                                </motion.button>
                            </div>

                            {/* Add Friend Form */}
                            <AnimatePresence>
                                {showAddFriend && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 p-4 space-y-3"
                                    >
                                        <input
                                            type="text"
                                            placeholder="Friend's Name"
                                            value={newFriendName}
                                            onChange={(e) => setNewFriendName(e.target.value)}
                                            className="w-full px-4 py-2 rounded-lg bg-white border border-teal-200 text-sm focus:ring-2 focus:ring-teal-400 outline-none"
                                        />
                                        <input
                                            type="email"
                                            placeholder="Friend's Email"
                                            value={newFriendEmail}
                                            onChange={(e) => setNewFriendEmail(e.target.value)}
                                            className="w-full px-4 py-2 rounded-lg bg-white border border-teal-200 text-sm focus:ring-2 focus:ring-teal-400 outline-none"
                                        />
                                        <input
                                            type="tel"
                                            placeholder="Phone (optional)"
                                            value={newFriendPhone}
                                            onChange={(e) => setNewFriendPhone(e.target.value)}
                                            className="w-full px-4 py-2 rounded-lg bg-white border border-teal-200 text-sm focus:ring-2 focus:ring-teal-400 outline-none"
                                        />
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={addFriend}
                                            className="w-full py-2 rounded-lg bg-gradient-to-r from-teal-400 to-emerald-500 text-white font-semibold text-sm hover:shadow-md transition-all"
                                        >
                                            Add Friend
                                        </motion.button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Friends List */}
                            <div className="space-y-3">
                                {friends.length === 0 ? (
                                    <div className="text-center py-8 text-slate-400">
                                        <Users className="w-12 h-12 mx-auto mb-2 opacity-30" />
                                        <p className="text-sm">No friends added yet</p>
                                    </div>
                                ) : (
                                    friends.map((friend) => (
                                        <motion.div
                                            key={friend.id}
                                            layout
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="glass rounded-2xl p-4 border border-slate-200 hover:border-teal-300 transition-all"
                                        >
                                            {editingFriendId === friend.id ? (
                                                // Edit Mode
                                                <div className="space-y-3">
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-semibold text-slate-600">Name</label>
                                                        <input
                                                            type="text"
                                                            value={editingFriendData.name}
                                                            onChange={(e) =>
                                                                setEditingFriendData({
                                                                    ...editingFriendData,
                                                                    name: e.target.value,
                                                                })
                                                            }
                                                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm focus:ring-2 focus:ring-teal-400 outline-none"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-semibold text-slate-600">Email</label>
                                                        <input
                                                            type="email"
                                                            value={editingFriendData.email}
                                                            onChange={(e) =>
                                                                setEditingFriendData({
                                                                    ...editingFriendData,
                                                                    email: e.target.value,
                                                                })
                                                            }
                                                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm focus:ring-2 focus:ring-teal-400 outline-none"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-semibold text-slate-600">Phone (optional)</label>
                                                        <input
                                                            type="tel"
                                                            value={editingFriendData.phone}
                                                            onChange={(e) =>
                                                                setEditingFriendData({
                                                                    ...editingFriendData,
                                                                    phone: e.target.value,
                                                                })
                                                            }
                                                            className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm focus:ring-2 focus:ring-teal-400 outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex gap-2 pt-2">
                                                        <motion.button
                                                            whileHover={{ scale: 1.02 }}
                                                            whileTap={{ scale: 0.98 }}
                                                            onClick={() => saveEditFriend(friend.id)}
                                                            className="flex-1 py-2 rounded-lg bg-gradient-to-r from-teal-400 to-emerald-500 text-white font-semibold text-sm hover:shadow-md transition-all"
                                                        >
                                                            Save
                                                        </motion.button>
                                                        <motion.button
                                                            whileHover={{ scale: 1.02 }}
                                                            whileTap={{ scale: 0.98 }}
                                                            onClick={cancelEditFriend}
                                                            className="flex-1 py-2 rounded-lg bg-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-300 transition-all"
                                                        >
                                                            Cancel
                                                        </motion.button>
                                                    </div>
                                                </div>
                                            ) : (
                                                // View Mode
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500" />
                                                            <p className="font-semibold text-slate-700" style={{ fontFamily: 'Outfit, sans-serif' }}>{friend.name}</p>
                                                            <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                                                                {friend.status === 'active' ? '✅ Active' : friend.status === 'sleeping' ? '😴 Sleeping' : '⚠️ Missed'}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-slate-500 mb-1">📧 {friend.email}</p>
                                                        {friend.phone && <p className="text-xs text-slate-500 mb-1">📱 {friend.phone}</p>}
                                                        <p className="text-[10px] text-slate-400">Last check-in: {new Date(friend.lastCheckIn).toLocaleString()}</p>
                                                    </div>
                                                    <div className="flex-1 mt-3 space-y-2">
                                                        {/* Shared songs for this friend */}
                                                        {(songsByFriend[friend.id] || []).length > 0 && (
                                                            <div className="space-y-2">
                                                                <p className="text-xs text-slate-500 font-semibold">Shared songs</p>
                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                                    {(songsByFriend[friend.id] || []).map(song => (
                                                                        <div key={song.id} className="rounded-xl overflow-hidden shadow-sm border bg-white">
                                                                            <div className="aspect-w-16 aspect-h-9">
                                                                                <iframe
                                                                                    src={`https://www.youtube.com/embed/${song.youtubeId}?rel=0`}
                                                                                    title="shared-song"
                                                                                    className="w-full h-36 rounded-lg"
                                                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}

                                                        <div className="flex items-center gap-2 mt-2">
                                                            <motion.button
                                                                whileHover={{ scale: 1.03 }}
                                                                whileTap={{ scale: 0.95 }}
                                                                onClick={() => handleMessageFriend(friend)}
                                                                className="flex-1 py-2 rounded-lg bg-gradient-to-r from-sage-500 to-teal-500 text-white font-semibold text-sm hover:shadow-md transition-all"
                                                            >
                                                                Message
                                                            </motion.button>
                                                            <motion.button
                                                                whileHover={{ scale: 1.03 }}
                                                                whileTap={{ scale: 0.95 }}
                                                                onClick={() => handleSendSong(friend.id)}
                                                                className="py-2 px-3 rounded-lg bg-white border border-slate-200 text-slate-700 hover:shadow-sm transition-all flex items-center gap-2"
                                                            >
                                                                <Music className="w-4 h-4 text-purple-600" />
                                                                Send Song
                                                            </motion.button>
                                                            <motion.button
                                                                whileHover={{ scale: 1.1 }}
                                                                whileTap={{ scale: 0.9 }}
                                                                onClick={() => startEditFriend(friend)}
                                                                className="p-2 rounded-lg hover:bg-blue-100 text-blue-500 transition-colors"
                                                                title="Edit friend"
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </motion.button>
                                                            <motion.button
                                                                whileHover={{ scale: 1.1 }}
                                                                whileTap={{ scale: 0.9 }}
                                                                onClick={() => deleteFriend(friend.id)}
                                                                className="p-2 rounded-lg hover:bg-red-100 text-red-500 transition-colors"
                                                                title="Delete friend"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </motion.button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    )}

                    {activeSettingsTab === 'privacy' && (
                        <motion.div
                            key="privacy"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="glass rounded-3xl p-6 space-y-4"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-sage-50/80 to-emerald-50/80 border border-sage-200/30">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sage-400 to-emerald-500 flex items-center justify-center shadow-md">
                                        <Shield className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: 'Outfit, sans-serif' }}>Local Storage Only</p>
                                        <p className="text-xs text-slate-400">All data stays on your device</p>
                                    </div>
                                    <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-sage-400 to-emerald-500 text-white text-xs font-medium shadow-sm">Active</div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50/80 to-yellow-50/80 border border-amber-200/30">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-md">
                                        <Star className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: 'Outfit, sans-serif' }}>Plan</p>
                                        <p className="text-xs text-slate-400">Haven is free forever — no hidden fees</p>
                                    </div>
                                    <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-white text-xs font-medium shadow-sm">Free</div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-red-50/80 to-rose-50/80 border border-red-200/30">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center shadow-md">
                                        <Zap className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: 'Outfit, sans-serif' }}>Clear All Data</p>
                                        <p className="text-xs text-slate-400">Permanently delete all stored data</p>
                                    </div>
                                    <div className="px-4 py-1.5 rounded-full bg-red-100 text-red-500 text-xs font-medium cursor-pointer hover:bg-red-200 transition-colors">Reset</div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* ===== ACHIEVEMENTS ===== */}
            <div className="relative z-10">
                <motion.h3
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 text-center"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                    ✦ Achievements (Level {userLevel}) ✦
                </motion.h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {achievements.map((ach, i) => {
                        const isUnlocked = userLevel >= ach.minLevel
                        return (
                            <motion.div
                                key={ach.title}
                                initial={{ scale: 0.7, opacity: 0, rotateZ: -5 }}
                                animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
                                transition={{ delay: 0.4 + i * 0.06, type: 'spring', stiffness: 300 }}
                                whileHover={{ scale: isUnlocked ? 1.08 : 1, rotateZ: isUnlocked ? 3 : 0, y: isUnlocked ? -5 : 0 }}
                                className={`rounded-2xl p-4 text-center transition-all border ${ach.borderColor} relative overflow-hidden ${isUnlocked ? `bg-gradient-to-br ${ach.color} hover:shadow-lg cursor-default` : 'bg-slate-500/20 border-slate-600 opacity-50'}`}
                                title={!isUnlocked ? `Unlock at Level ${ach.minLevel}` : ''}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${ach.color} ${isUnlocked ? 'opacity-50' : 'opacity-0'}`} />
                                <div className="relative z-10">
                                    <motion.div
                                        animate={{ y: [0, -3, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                        className={`text-3xl mb-2 ${!isUnlocked ? 'opacity-40' : ''}`}
                                    >
                                        {isUnlocked ? ach.emoji : '🔒'}
                                    </motion.div>
                                    <p className={`text-sm font-bold ${isUnlocked ? 'text-slate-800' : 'text-slate-600'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>{ach.title}</p>
                                    <p className={`text-[10px] mt-1 font-semibold ${isUnlocked ? 'text-slate-700' : 'text-slate-600'}`}>{isUnlocked ? ach.desc : `Lvl ${ach.minLevel}`}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>

            {/* ===== SLEEP WARNING POPUP ===== */}
            <AnimatePresence>
                {showSleepWarning && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                        onClick={() => setShowSleepWarning(false)}
                    >
                        <motion.div
                            onClick={(e) => e.stopPropagation()}
                            className="glass rounded-3xl p-6 max-w-sm w-full space-y-4 border border-amber-300"
                        >
                            <div className="flex items-center gap-3 text-amber-600 mb-4">
                                <AlertCircle className="w-8 h-8" />
                                <h3 className="text-xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Poor Sleep Alert ⚠️</h3>
                            </div>

                            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 space-y-3">
                                <p className="text-sm text-slate-700 font-semibold">Your current sleep schedule only provides:</p>
                                <p className="text-3xl font-bold text-amber-600 text-center">{calculateSleepDuration(sleepStart, wakeUpTime).toFixed(1)} hours</p>
                                
                                <div className="mt-4 space-y-2">
                                    <p className="text-sm text-slate-600 font-semibold">Health Recommendation:</p>
                                    <ul className="text-xs text-slate-600 space-y-1 ml-3">
                                        <li>✅ Minimum: 5-6 hours</li>
                                        <li>💤 Optimal: 7-8 hours</li>
                                        <li>⏰ Consistent sleep time helps regulate circadian rhythm</li>
                                    </ul>
                                </div>

                                <p className="text-xs text-amber-700 italic mt-4">Adequate sleep is essential for mental health and emotional wellness. Please adjust your schedule for better rest!</p>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setShowSleepWarning(false)}
                                className="w-full py-3 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold hover:shadow-lg transition-all"
                            >
                                I'll Improve My Sleep 😴
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ===== SIGN OUT ===== */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="relative z-10"
            >
                <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleLogoutClick}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-red-50 to-rose-50 hover:from-red-100 hover:to-rose-100 border border-red-200/30 text-red-600 font-semibold transition-all cursor-pointer shadow-sm hover:shadow-md"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                </motion.button>
            </motion.div>

            {/* === LOGOUT FEEDBACK MODAL === */}
            <AnimatePresence>
                {showLogoutFeedback && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowLogoutFeedback(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl"
                        >
                            <div className="space-y-5">
                                {/* Header */}
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-2">We'll miss you! 💙</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">Before you go, help us improve by sharing your feedback</p>
                                </div>

                                {/* Reason Selection */}
                                <div className="space-y-3">
                                    <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Why are you leaving?</label>
                                    <div className="space-y-2">
                                        {[
                                            { value: 'not-helpful', label: '😕 Not helpful for me' },
                                            { value: 'features', label: '⚙️ Missing features' },
                                            { value: 'technical', label: '🐛 Technical issues' },
                                            { value: 'time', label: '⏰ No time right now' },
                                            { value: 'other', label: '🤔 Other reason' }
                                        ].map(reason => (
                                            <label key={reason.value} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-slate-50 border-2 transition-all"
                                                style={{
                                                    borderColor: selectedReason === reason.value ? '#568456' : '#e5e7eb',
                                                    backgroundColor: selectedReason === reason.value ? '#f4f7f4' : 'transparent'
                                                }}
                                            >
                                                <input
                                                    type="radio"
                                                    name="reason"
                                                    value={reason.value}
                                                    checked={selectedReason === reason.value}
                                                    onChange={(e) => setSelectedReason(e.target.value)}
                                                    className="cursor-pointer accent-sage-500"
                                                />
                                                <span className="text-sm font-medium text-slate-700">{reason.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Feedback Text */}
                                <div>
                                    <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-2">Additional feedback (optional)</label>
                                    <textarea
                                        value={feedbackText}
                                        onChange={(e) => setFeedbackText(e.target.value)}
                                        placeholder="Tell us what could be better..."
                                        className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-sage-400 focus:outline-none text-slate-700 bg-white resize-none h-24 text-sm"
                                    />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-2">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setShowLogoutFeedback(false)}
                                        className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-all cursor-pointer"
                                    >
                                        Keep me here
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={submitFeedbackAndLogout}
                                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-sage-500 to-sage-600 text-white font-semibold hover:shadow-lg transition-all cursor-pointer"
                                    >
                                        Sign Out
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
