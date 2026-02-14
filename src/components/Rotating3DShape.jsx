import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

// Pure CSS 3D rotating shape — no external 3D library needed
export default function Rotating3DShape() {
    const [mouseX, setMouseX] = useState(0)
    const [mouseY, setMouseY] = useState(0)

    useEffect(() => {
        const handleMouse = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 30
            const y = (e.clientY / window.innerHeight - 0.5) * 30
            setMouseX(x)
            setMouseY(y)
        }
        window.addEventListener('mousemove', handleMouse)
        return () => window.removeEventListener('mousemove', handleMouse)
    }, [])

    const faces = [
        { rotateY: 0, translateZ: 60, color: 'from-sage-300/60 to-sage-400/60' },
        { rotateY: 90, translateZ: 60, color: 'from-lavender-300/60 to-lavender-400/60' },
        { rotateY: 180, translateZ: 60, color: 'from-sky-300/60 to-cyan-400/60' },
        { rotateY: 270, translateZ: 60, color: 'from-rose-300/60 to-pink-400/60' },
        { rotateX: 90, translateZ: 60, color: 'from-amber-300/60 to-orange-400/60' },
        { rotateX: -90, translateZ: 60, color: 'from-sand-300/60 to-sand-400/60' },
    ]

    const icons = ['🌿', '💜', '🌊', '🌸', '⭐', '🕊️']

    return (
        <div className="flex items-center justify-center" style={{ perspective: '800px' }}>
            <motion.div
                animate={{ rotateY: 360, rotateX: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{
                    width: 120,
                    height: 120,
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${-mouseY}deg) rotateY(${mouseX}deg)`,
                }}
            >
                {faces.map((face, i) => (
                    <div
                        key={i}
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${face.color} backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-xl`}
                        style={{
                            transformStyle: 'preserve-3d',
                            backfaceVisibility: 'hidden',
                            transform: `${face.rotateX ? `rotateX(${face.rotateX}deg)` : ''} ${face.rotateY !== undefined ? `rotateY(${face.rotateY}deg)` : ''} translateZ(${face.translateZ}px)`,
                        }}
                    >
                        <span className="text-3xl" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
                            {icons[i]}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    )
}
