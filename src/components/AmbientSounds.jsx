import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX, ChevronDown } from 'lucide-react'

const sounds = [
    { name: 'Rain', emoji: '🌧️', frequency: 'brown' },
    { name: 'Ocean', emoji: '🌊', frequency: 'pink' },
    { name: 'Wind', emoji: '🍃', frequency: 'white' },
    { name: 'Forest', emoji: '🌲', frequency: 'green' },
]

// Generate ambient noise using Web Audio API
function createNoiseGenerator(type = 'brown') {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)()
    const bufferSize = 2 * audioCtx.sampleRate
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate)
    const output = noiseBuffer.getChannelData(0)

    // Generate noise based on type
    let lastOut = 0
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1
        switch (type) {
            case 'brown':
                output[i] = (lastOut + (0.02 * white)) / 1.02
                lastOut = output[i]
                output[i] *= 3.5
                break
            case 'pink':
                // Simplified pink noise
                let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
                b0 = 0.99886 * b0 + white * 0.0555179
                b1 = 0.99332 * b1 + white * 0.0750759
                b2 = 0.96900 * b2 + white * 0.1538520
                b3 = 0.86650 * b3 + white * 0.3104856
                b4 = 0.55000 * b4 + white * 0.5329522
                b5 = -0.7616 * b5 - white * 0.0168980
                output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362
                output[i] *= 0.11
                b6 = white * 0.115926
                break
            case 'white':
                output[i] = white * 0.3
                break
            case 'green':
                // Brown noise with low pass for deeper forest feel
                output[i] = (lastOut + (0.01 * white)) / 1.01
                lastOut = output[i]
                output[i] *= 5
                break
            default:
                output[i] = white * 0.3
        }
    }

    const whiteNoise = audioCtx.createBufferSource()
    whiteNoise.buffer = noiseBuffer
    whiteNoise.loop = true

    const gainNode = audioCtx.createGain()
    gainNode.gain.value = 0.3

    // Add a gentle filter for warmth
    const filter = audioCtx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = type === 'green' ? 400 : type === 'brown' ? 800 : 2000

    whiteNoise.connect(filter)
    filter.connect(gainNode)
    gainNode.connect(audioCtx.destination)

    return { source: whiteNoise, gain: gainNode, context: audioCtx }
}

export default function AmbientSounds() {
    const [isPlaying, setIsPlaying] = useState(false)
    const [selectedSound, setSelectedSound] = useState(0)
    const [volume, setVolume] = useState(30)
    const [showPicker, setShowPicker] = useState(false)
    const audioRef = useRef(null)

    const toggleSound = () => {
        if (isPlaying) {
            stopSound()
        } else {
            startSound()
        }
    }

    const startSound = () => {
        try {
            const audio = createNoiseGenerator(sounds[selectedSound].frequency)
            audio.source.start()
            audio.gain.gain.value = volume / 100
            audioRef.current = audio
            setIsPlaying(true)
        } catch (e) {
            console.log('Audio not available')
        }
    }

    const stopSound = () => {
        if (audioRef.current) {
            audioRef.current.source.stop()
            audioRef.current.context.close()
            audioRef.current = null
        }
        setIsPlaying(false)
    }

    const changeSound = (idx) => {
        setSelectedSound(idx)
        setShowPicker(false)
        if (isPlaying) {
            stopSound()
            setTimeout(() => {
                const audio = createNoiseGenerator(sounds[idx].frequency)
                audio.source.start()
                audio.gain.gain.value = volume / 100
                audioRef.current = audio
                setIsPlaying(true)
            }, 100)
        }
    }

    const handleVolumeChange = (e) => {
        const v = parseInt(e.target.value)
        setVolume(v)
        if (audioRef.current) {
            audioRef.current.gain.gain.value = v / 100
        }
    }

    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.source.stop()
                audioRef.current.context.close()
            }
        }
    }, [])

    return (
        <div className="relative">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPicker(!showPicker)}
                className={`
          flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer
          ${isPlaying
                        ? 'bg-sage-100 text-sage-700 shadow-md shadow-sage-200/50'
                        : 'bg-white/60 text-slate-400 hover:bg-white hover:text-slate-600'
                    }
        `}
            >
                {isPlaying ? (
                    <Volume2 className="w-3.5 h-3.5" />
                ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                )}
                <span>{sounds[selectedSound].emoji}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${showPicker ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
                {showPicker && (
                    <motion.div
                        initial={{ opacity: 0, y: -5, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.95 }}
                        className="absolute top-full mt-2 right-0 w-56 p-3 rounded-2xl glass shadow-xl z-50"
                    >
                        <p className="text-xs font-medium text-slate-500 mb-2">Ambient Sounds</p>
                        <div className="grid grid-cols-2 gap-1.5 mb-3">
                            {sounds.map((s, i) => (
                                <button
                                    key={s.name}
                                    onClick={() => changeSound(i)}
                                    className={`
                    flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all cursor-pointer
                    ${selectedSound === i
                                            ? 'bg-sage-100 text-sage-700 font-medium'
                                            : 'hover:bg-white/50 text-slate-500'
                                        }
                  `}
                                >
                                    <span>{s.emoji}</span>
                                    <span>{s.name}</span>
                                </button>
                            ))}
                        </div>

                        {/* Volume slider */}
                        <div className="flex items-center gap-2">
                            <VolumeX className="w-3 h-3 text-slate-400" />
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={volume}
                                onChange={handleVolumeChange}
                                className="flex-1 h-1 bg-slate-200 rounded-full appearance-none cursor-pointer accent-sage-500"
                            />
                            <Volume2 className="w-3 h-3 text-slate-400" />
                        </div>

                        {/* Play/Stop button */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={toggleSound}
                            className={`
                w-full mt-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer
                ${isPlaying
                                    ? 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                                    : 'bg-gradient-to-r from-sage-400 to-sage-500 text-white shadow-md'
                                }
              `}
                        >
                            {isPlaying ? 'Stop Sound' : 'Play Sound'}
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
