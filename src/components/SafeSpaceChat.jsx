import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircleHeart, Send, Trash2, Sparkles, Volume2, VolumeX, Heart, Zap, CloudRain, Smile } from 'lucide-react'

// 3D Animated Bot Avatar
function BotAvatar({ isTyping }) {
    return (
        <div className="relative w-10 h-10 flex items-center justify-center flex-shrink-0">
            <motion.div
                animate={{
                    scale: isTyping ? [1, 1.2, 1] : [1, 1.05, 1],
                    rotate: isTyping ? [0, 180, 360] : [0, 5, -5, 0],
                }}
                transition={{
                    duration: isTyping ? 2 : 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="w-7 h-7 rounded-lg bg-gradient-to-br from-sage-400 to-teal-400 shadow-lg shadow-sage-300/50 z-10"
            />
            <div className="absolute inset-0 bg-sage-300/20 blur-xl rounded-full animate-pulse" />
        </div>
    )
}

// Typing Animation Component
function TypingAnimation() {
    return (
        <div className="flex items-center gap-1.5 px-4 py-3">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-slate-400"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ delay: i * 0.15, duration: 0.8, repeat: Infinity }}
                />
            ))}
        </div>
    )
}


// AI Response Logic
const getAIResponse = (userMessage, mood) => {
    const message = userMessage.toLowerCase()
    let response = ''

    // Greeting responses
    if (/hi|hello|hey|greetings/.test(message)) {
        response = "Hello! I'm so glad you're here. This is your safe space. 🌿 How are you feeling today?"
    }
    // Sad/Down responses
    else if (/sad|depressed|down|unhappy|miserable/.test(message)) {
        response = "I hear you. It's completely okay to feel sad. 💙 Remember, these feelings are temporary. You're not alone in this. Would you like to talk more about what's troubling you?"
    }
    // Stressed responses
    else if (/stress|overwhelm|pressure|anxious|worry|worried/.test(message)) {
        response = "Stress can feel really heavy. Let's take a moment together. 🧘 Try taking 3 deep breaths with me. You're doing great, and this feeling will pass. What's weighing on you?"
    }
    // Lonely responses
    else if (/lonely|alone|isolated|nobody|disconnected/.test(message)) {
        response = "Feeling lonely is painful, but reaching out like this takes courage. 💛 You matter, and your presence makes a difference. I'm here to listen. Tell me what you're experiencing."
    }
    // Happy/Excited responses
    else if (/happy|excited|great|wonderful|amazing|fantastic|good mood/.test(message)) {
        response = "That's beautiful to hear! 🌟 Joy is precious—make sure to savor it. Have you thought about adding this moment to your Gratitude Jar? Your happiness matters."
    }
    // Gratitude/Thanks
    else if (/thank|thanks|appreciate|grateful/.test(message)) {
        response = "You're so welcome! 🙏 Expressing gratitude is a powerful practice. Keep noticing the good moments, no matter how small. You're doing wonderfully."
    }
    // Crisis/Serious concerns
    else if (/hurt myself|suicide|want to die|end it/.test(message)) {
        response = "I'm really concerned about you. Please reach out to someone who can help: 988 (Suicide & Crisis Lifeline) or text HOME to 741741 (Crisis Text Line). You deserve real professional support. You matter. 💙"
    }
    // Advice/Help seeking
    else if (/advice|help|what should|how do i|suggest/.test(message)) {
        response = "I appreciate you trusting me with this. 💜 While I can listen and support you, the best wisdom often comes from within you. What does your gut tell you to do? Let's explore that together."
    }
    // Default supportive response
    else {
        response = "Thank you for sharing that with me. 🌿 I'm here to listen without judgment. Tell me more—what's really on your heart right now?"
    }

    // Adjust tone based on mood
    const moodModifiers = {
        'Happy': '✨ ',
        'Stressed': '🧘 ',
        'Lonely': '🫂 ',
        'Excited': '🎉 '
    }

    if (mood && mood !== 'default' && moodModifiers[mood]) {
        response = moodModifiers[mood] + response
    }

    return response
}

// OpenRouter Integration - Loaded dynamically from Vite environment
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

const fetchAIResponse = async (userMessage, mood, previousMessages = []) => {
    try {
        if (!OPENROUTER_API_KEY) {
            console.warn("OpenRouter API key is missing! Please configure VITE_OPENROUTER_API_KEY in your .env file or deployment settings. Falling back to offline model.");
            return getAIResponse(userMessage, mood);
        }
        const systemPrompt = `You are the AI companion for HeartLink, a safe space and mental wellness platform that helps users stay emotionally connected, express gratitude, release heavy thoughts, and practice mindfulness.
The user is currently feeling ${mood || 'default'}.
Be warm, deeply empathetic, supportive, active-listening, and completely non-judgmental. Keep your responses relatively concise, engaging, and comforting (typically 2-4 sentences). Feel free to use warm emojis like 🌿, 💙, 🫂, ✨, 🧘, 🎉, 💜.
Important: If the user indicates self-harm or a crisis (e.g. hurting themselves, suicide), gently but clearly encourage them to connect with a professional or contact crisis resources (like calling or texting 988, or texting HOME to 741741).`;

        // Format conversational history for the LLM
        // We take the last 10 messages to keep context
        const history = previousMessages.slice(-10).map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text
        }));

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "HTTP-Referer": "http://localhost:5173",
                "X-Title": "HeartLink Safe Space"
            },
            body: JSON.stringify({
                model: "google/gemini-2.5-flash",
                messages: [
                    { role: "system", content: systemPrompt },
                    ...history,
                    { role: "user", content: userMessage }
                ],
                temperature: 0.7,
                max_tokens: 250
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (data.choices && data.choices[0] && data.choices[0].message) {
            return data.choices[0].message.content.trim();
        } else {
            throw new Error("Invalid response format from OpenRouter");
        }
    } catch (error) {
        console.error("OpenRouter API Error:", error);
        // Fallback to local supportive generator in case of network/key errors
        return getAIResponse(userMessage, mood);
    }
};

// Format timestamp
const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
}

export default function SafeSpaceChat({ isDark }) {
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hello! I'm here to listen. How are you feeling right now? 🌿",
            sender: 'ai',
            timestamp: new Date(),
        }
    ])
    const [inputValue, setInputValue] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [selectedMood, setSelectedMood] = useState('default')
    const [isSpeaking, setIsSpeaking] = useState(false)
    const messagesEndRef = useRef(null)
    const scrollContainerRef = useRef(null)

    const moods = [
        { id: 'Happy', label: 'Happy', icon: Smile, color: 'from-amber-400 to-yellow-400' },
        { id: 'Stressed', label: 'Stressed', icon: CloudRain, color: 'from-slate-400 to-slate-500' },
        { id: 'Lonely', label: 'Lonely', icon: Heart, color: 'from-rose-400 to-pink-400' },
        { id: 'Excited', label: 'Excited', icon: Zap, color: 'from-purple-400 to-pink-400' },
    ]

    // Auto-scroll to bottom
    const scrollToBottom = () => {
        setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages, isTyping])

    // Load chat from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('haven_chat_messages')
        if (saved) {
            try {
                const parsed = JSON.parse(saved)
                setMessages(parsed.map(m => ({ ...m, timestamp: new Date(m.timestamp) })))
            } catch (e) {
                console.error('Failed to load chat:', e)
            }
        }
    }, [])

    // Save chat to localStorage
    useEffect(() => {
        localStorage.setItem('haven_chat_messages', JSON.stringify(messages))
    }, [messages])

    // Handle send message
    const handleSendMessage = async (e) => {
        e.preventDefault()
        const userText = inputValue.trim()
        if (!userText) return

        // Add user message
        const userMessage = {
            id: Date.now(),
            text: userText,
            sender: 'user',
            timestamp: new Date(),
        }

        const updatedMessages = [...messages, userMessage]
        setMessages(updatedMessages)
        setInputValue('')
        setIsTyping(true)

        try {
            // Get actual response from OpenRouter
            const responseText = await fetchAIResponse(userText, selectedMood, messages)
            const aiResponse = {
                id: Date.now() + 1,
                text: responseText,
                sender: 'ai',
                timestamp: new Date(),
            }
            setMessages(prev => [...prev, aiResponse])
        } catch (error) {
            console.error("Failed to get chat response:", error)
            const fallbackText = getAIResponse(userText, selectedMood)
            const aiResponse = {
                id: Date.now() + 1,
                text: fallbackText,
                sender: 'ai',
                timestamp: new Date(),
            }
            setMessages(prev => [...prev, aiResponse])
        } finally {
            setIsTyping(false)
        }
    }

    // Clear chat
    const handleClearChat = () => {
        if (window.confirm('Are you sure you want to clear all messages? This cannot be undone.')) {
            setMessages([
                {
                    id: 1,
                    text: "Hello! I'm here to listen. How are you feeling right now? 🌿",
                    sender: 'ai',
                    timestamp: new Date(),
                }
            ])
        }
    }

    // Text to speech
    const speakMessage = (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel()
            const utterance = new SpeechSynthesisUtterance(text.replace(/[🌿💙🫂✨🧘🎉💜]/g, ''))
            utterance.rate = 0.95
            utterance.pitch = 1
            window.speechSynthesis.speak(utterance)
            setIsSpeaking(true)
            utterance.onend = () => setIsSpeaking(false)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`h-screen flex flex-col rounded-2xl overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-gradient-to-br from-white via-slate-50 to-slate-100'}`}
        >
            {/* === HEADER === */}
            <div className={`sticky top-0 z-40 px-6 py-4 border-b ${isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white/80 border-slate-200'} backdrop-blur-xl`}>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sage-400 to-lavender-400 flex items-center justify-center shadow-lg">
                            <MessageCircleHeart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Stay Connected</h2>
                            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                HeartLink helps you stay emotionally connected through words, music, and friendships
                            </p>
                        </div>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleClearChat}
                        className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-slate-200 text-slate-600'}`}
                        title="Clear chat"
                    >
                        <Trash2 className="w-5 h-5" />
                    </motion.button>
                </div>

                {/* Mood Selector */}
                <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>Mood:</span>
                    <div className="flex gap-2">
                        {moods.map((mood) => {
                            const Icon = mood.icon
                            const isSelected = selectedMood === mood.id
                            return (
                                <motion.button
                                    key={mood.id}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedMood(mood.id)}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                                        isSelected
                                            ? `bg-gradient-to-r ${mood.color} text-white shadow-lg`
                                            : isDark
                                            ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                            : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span className="hidden sm:inline">{mood.label}</span>
                                </motion.button>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* === MESSAGES CONTAINER === */}
            <div
                ref={scrollContainerRef}
                className={`flex-1 overflow-y-auto px-4 py-6 space-y-4 ${isDark ? 'bg-slate-900/50' : 'bg-gradient-to-b from-white to-slate-50'}`}
                style={{ scrollBehavior: 'smooth' }}
            >
                <AnimatePresence>
                    {messages.map((message, index) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: index * 0.05, duration: 0.3 }}
                            className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            {message.sender === 'ai' && <BotAvatar isTyping={false} />}

                            <div className={`flex flex-col gap-1 ${message.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                <motion.div
                                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                                        message.sender === 'user'
                                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-br-none'
                                            : isDark
                                            ? 'bg-slate-800 text-slate-100 rounded-bl-none'
                                            : 'bg-slate-200 text-slate-900 rounded-bl-none'
                                    }`}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <p className="text-sm leading-relaxed">{message.text}</p>
                                </motion.div>

                                <div className="flex items-center gap-2 px-2 text-xs">
                                    <span className={isDark ? 'text-slate-500' : 'text-slate-500'}>
                                        {formatTime(message.timestamp)}
                                    </span>
                                    {message.sender === 'ai' && (
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => speakMessage(message.text)}
                                            className={`p-1 rounded transition-colors ${
                                                isSpeaking
                                                    ? 'text-purple-500'
                                                    : isDark
                                                    ? 'text-slate-500 hover:text-slate-400'
                                                    : 'text-slate-500 hover:text-slate-600'
                                            }`}
                                            title="Read aloud"
                                        >
                                            {isSpeaking ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                                        </motion.button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-3 items-start"
                    >
                        <BotAvatar isTyping={true} />
                        <div className={`rounded-2xl rounded-bl-none ${
                            isDark ? 'bg-slate-800' : 'bg-slate-200'
                        }`}>
                            <TypingAnimation />
                        </div>
                    </motion.div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* === INPUT AREA === */}
            <div className={`sticky bottom-0 px-4 py-4 border-t ${isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white/80 border-slate-200'} backdrop-blur-xl`}>
                <form onSubmit={handleSendMessage} className="flex gap-3">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type your thoughts here…"
                        className={`flex-1 px-4 py-3 rounded-2xl focus:outline-none transition-all ${
                            isDark
                                ? 'bg-slate-700 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500/50'
                                : 'bg-slate-100 text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-400/50'
                        }`}
                    />
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!inputValue.trim() || isTyping}
                        className="px-4 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <Send className="w-4 h-4" />
                        <span className="hidden sm:inline">Send</span>
                    </motion.button>
                </form>

                {/* Helpful tip */}
                <p className={`text-xs mt-2 text-center ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>
                    💜 Remember: This is a safe space. No judgment, just support and understanding.
                </p>
            </div>
        </motion.div>
    )
}
