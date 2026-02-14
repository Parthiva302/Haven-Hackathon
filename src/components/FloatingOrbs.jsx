import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const orbs = [
    { size: 300, color: 'bg-sage-300', x: '10%', y: '20%', duration: 20 },
    { size: 250, color: 'bg-lavender-300', x: '70%', y: '10%', duration: 25 },
    { size: 200, color: 'bg-sand-300', x: '80%', y: '60%', duration: 18 },
    { size: 180, color: 'bg-rose-200', x: '20%', y: '70%', duration: 22 },
    { size: 150, color: 'bg-sky-200', x: '50%', y: '40%', duration: 30 },
]

export default function FloatingOrbs() {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {orbs.map((orb, i) => (
                <motion.div
                    key={i}
                    className={`orb ${orb.color}`}
                    style={{
                        width: orb.size,
                        height: orb.size,
                        left: orb.x,
                        top: orb.y,
                    }}
                    animate={{
                        x: [0, 30, -20, 40, 0],
                        y: [0, -40, 20, -30, 0],
                        scale: [1, 1.1, 0.9, 1.05, 1],
                    }}
                    transition={{
                        duration: orb.duration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    )
}
