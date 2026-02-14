
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Heart, Clock, Loader2, Sparkles, X, PlusCircle, MessageCircle } from 'lucide-react'

const initialPosts = [
    { id: 1, text: "I finally stood up for myself today. It was scary but I feel so much lighter.", emotion: 'brave', color: 'from-orange-400 to-red-500', timestamp: Date.now() - 3600000, likes: 12 },
    { id: 2, text: "Just realized that my progress doesn't have to look like anyone else's.", emotion: 'calm', color: 'from-blue-400 to-cyan-500', timestamp: Date.now() - 7200000, likes: 24 },
    { id: 3, text: "Having a really tough day with anxiety. Sending love to anyone else struggling.", emotion: 'anxious', color: 'from-purple-400 to-indigo-500', timestamp: Date.now() - 12800000, likes: 45 },
    { id: 4, text: "Grateful for the small things: hot coffee, sunshine, and my cat.", emotion: 'grateful', color: 'from-amber-400 to-yellow-500', timestamp: Date.now() - 86400000, likes: 8 },
    { id: 5, text: "Taking it one breath at a time. We got this.", emotion: 'brave', color: 'from-orange-400 to-red-500', timestamp: Date.now() - 20000000, likes: 15 },
    { id: 6, text: "Sometimes I just want to disappear for a while.", emotion: 'sad', color: 'from-slate-400 to-slate-500', timestamp: Date.now() - 25000000, likes: 32 },
    { id: 7, text: "My dog looked at me with so much love today. I'm crying.", emotion: 'happy', color: 'from-emerald-400 to-teal-500', timestamp: Date.now() - 30000000, likes: 50 },
    { id: 8, text: "I managed to get out of bed and shower. Small wins.", emotion: 'brave', color: 'from-orange-400 to-red-500', timestamp: Date.now() - 36000000, likes: 104 },
    { id: 9, text: "Does anyone else feel like they're pretending to be an adult?", emotion: 'anxious', color: 'from-purple-400 to-indigo-500', timestamp: Date.now() - 42000000, likes: 67 },
    { id: 10, text: "Sunset today was absolute magic. ✨", emotion: 'grateful', color: 'from-amber-400 to-yellow-500', timestamp: Date.now() - 45000000, likes: 19 },
]

export default function CommunityFeelings() {
    const [posts, setPosts] = useState(() => {
        const saved = localStorage.getItem('haven_community_posts')
        return saved ? JSON.parse(saved) : initialPosts
    })
    const [newPost, setNewPost] = useState('')
    const [selectedEmotion, setSelectedEmotion] = useState('calm')
    const [isPosting, setIsPosting] = useState(false)
    const [showInput, setShowInput] = useState(false)

    useEffect(() => {
        localStorage.setItem('haven_community_posts', JSON.stringify(posts))
    }, [posts])

    const emotions = [
        { id: 'calm', label: 'Calm', color: 'from-blue-400 to-cyan-500', bg: 'bg-blue-50' },
        { id: 'happy', label: 'Happy', color: 'from-emerald-400 to-teal-500', bg: 'bg-emerald-50' },
        { id: 'grateful', label: 'Grateful', color: 'from-amber-400 to-yellow-500', bg: 'bg-amber-50' },
        { id: 'brave', label: 'Brave', color: 'from-orange-400 to-red-500', bg: 'bg-orange-50' },
        { id: 'anxious', label: 'Anxious', color: 'from-purple-400 to-indigo-500', bg: 'bg-purple-50' },
        { id: 'sad', label: 'Sad', color: 'from-slate-400 to-slate-500', bg: 'bg-slate-50' },
    ]

    const quickEmojis = ["❤️", "🫂", "😂", "😢", "🔥", "✨", "🙏", "💪", "😊", "🤔", "🎉", "😴", "🌟", "🌸"]

    const handlePost = () => {
        if (!newPost.trim()) return

        setIsPosting(true)

        // Simulate network delay
        setTimeout(() => {
            const emotion = emotions.find(e => e.id === selectedEmotion)
            const post = {
                id: Date.now(),
                text: newPost,
                emotion: selectedEmotion,
                color: emotion.color,
                timestamp: Date.now(),
                likes: 0
            }
            setPosts([post, ...posts])
            setNewPost('')
            setIsPosting(false)
            setShowInput(false)
        }, 800)
    }

    const [likedPosts, setLikedPosts] = useState(() => {
        const saved = localStorage.getItem('haven_liked_posts')
        return saved ? new Set(JSON.parse(saved)) : new Set()
    })

    const handleLike = (id) => {
        if (likedPosts.has(id)) return // Prevent multiple likes

        const newLiked = new Set(likedPosts)
        newLiked.add(id)
        setLikedPosts(newLiked)
        localStorage.setItem('haven_liked_posts', JSON.stringify([...newLiked]))

        setPosts(posts.map(p => {
            if (p.id === id) {
                return { ...p, likes: p.likes + 1, liked: true }
            }
            return p
        }))
    }

    const timeAgo = (timestamp) => {
        const seconds = Math.floor((Date.now() - timestamp) / 1000)
        if (seconds < 60) return 'just now'
        const minutes = Math.floor(seconds / 60)
        if (minutes < 60) return `${minutes}m ago`
        const hours = Math.floor(minutes / 60)
        if (hours < 24) return `${hours}h ago`
        return '1d+ ago'
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pb-20 relative min-h-screen"
        >
            {/* Header */}
            <div className="text-center mb-8 space-y-2">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-block p-3 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 mb-2 shadow-sm"
                >
                    <MessageCircle className="w-6 h-6 text-indigo-500" />
                </motion.div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Anonymous Feelings
                </h2>
                <p className="text-sm text-slate-400 max-w-xs mx-auto">
                    Share your thoughts without judgment. You are safe here.
                </p>
            </div>

            {/* Input Area Toggle */}
            <AnimatePresence>
                {!showInput && (
                    <motion.button
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowInput(true)}
                        className="fixed bottom-24 right-6 z-30 flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-lg hover:shadow-xl transition-all"
                        style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                        <PlusCircle className="w-5 h-5" />
                        Share Feeling
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Post Input Modal/Card */}
            <AnimatePresence>
                {showInput && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
                    >
                        <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative">
                            <button
                                onClick={() => setShowInput(false)}
                                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            >
                                <X className="w-5 h-5 text-slate-400" />
                            </button>

                            <h3 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-200" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                How are you feeling?
                            </h3>

                            {/* Emotion Selector */}
                            <div className="flex gap-2 overflow-x-auto pb-4 mb-2 no-scrollbar">
                                {emotions.map(e => (
                                    <button
                                        key={e.id}
                                        onClick={() => setSelectedEmotion(e.id)}
                                        className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${selectedEmotion === e.id
                                            ? `bg-gradient-to-r ${e.color} text-white border-transparent`
                                            : 'bg-white dark:bg-slate-700 text-slate-500 border-slate-200 dark:border-slate-600'
                                            }`}
                                    >
                                        {e.label}
                                    </button>
                                ))}
                            </div>

                            <textarea
                                value={newPost}
                                onChange={(e) => setNewPost(e.target.value)}
                                placeholder="I'm feeling..."
                                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-200 outline-none resize-none text-slate-700 dark:text-slate-200 mb-2 h-32"
                            />

                            {/* Emoji Picker */}
                            <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
                                {quickEmojis.map(emoji => (
                                    <button
                                        key={emoji}
                                        onClick={() => setNewPost(prev => prev + emoji)}
                                        className="text-xl hover:scale-125 transition-transform p-1 hover:bg-slate-100 rounded-lg"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={handlePost}
                                disabled={!newPost.trim() || isPosting}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isPosting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                                Share Anonymously
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Feed */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 mx-auto max-w-6xl px-4">
                {posts.map((post, i) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="break-inside-avoid mb-4"
                    >
                        <div className="glass rounded-2xl p-5 border border-white/50 dark:border-slate-700/50 hover:shadow-md transition-shadow relative overflow-hidden group">
                            {/* Gradient Top Line */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${post.color}`} />

                            <div className="flex justify-between items-start mb-3">
                                <span className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-gradient-to-r ${post.color} text-white bg-clip-text text-transparent bg-opacity-10`} style={{ backgroundColor: 'rgba(0,0,0,0.03)' }}>
                                    {post.emotion}
                                </span>
                                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {timeAgo(post.timestamp)}
                                </span>
                            </div>

                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                                "{post.text}"
                            </p>

                            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700/50">
                                <button
                                    onClick={() => handleLike(post.id)}
                                    className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${post.liked ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'}`}
                                >
                                    <Heart className={`w-3.5 h-3.5 ${post.liked ? 'fill-rose-500' : ''}`} />
                                    {post.likes > 0 && post.likes}
                                </button>
                                <Sparkles className="w-3.5 h-3.5 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {posts.length === 0 && (
                <div className="text-center py-20 opacity-50">
                    <p>No feelings shared yet. Be the first.</p>
                </div>
            )}
        </motion.div>
    )
}
