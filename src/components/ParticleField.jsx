import { useEffect, useRef, useState } from 'react'

function Particle({ canvas, ctx }) {
    this.x = Math.random() * canvas.width
    this.y = Math.random() * canvas.height
    this.size = Math.random() * 2.5 + 0.5
    this.speedX = (Math.random() - 0.5) * 0.4
    this.speedY = (Math.random() - 0.5) * 0.4
    this.opacity = Math.random() * 0.5 + 0.1
    this.hue = Math.random() > 0.5 ? 140 : 270 // sage or lavender

    this.update = function (mouse) {
        this.x += this.speedX
        this.y += this.speedY

        // Mouse interaction
        if (mouse.x && mouse.y) {
            const dx = mouse.x - this.x
            const dy = mouse.y - this.y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < 120) {
                const force = (120 - dist) / 120
                this.x -= (dx / dist) * force * 2
                this.y -= (dy / dist) * force * 2
                this.opacity = Math.min(this.opacity + 0.02, 0.8)
            }
        }

        // Wrap around
        if (this.x < 0) this.x = canvas.width
        if (this.x > canvas.width) this.x = 0
        if (this.y < 0) this.y = canvas.height
        if (this.y > canvas.height) this.y = 0
    }

    this.draw = function () {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${this.hue}, 40%, 65%, ${this.opacity})`
        ctx.fill()
    }
}

export default function ParticleField() {
    const canvasRef = useRef(null)
    const mouseRef = useRef({ x: null, y: null })
    const animFrameRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()

        const particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000))
        const particles = []
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle({ canvas, ctx }))
        }

        const drawConnections = () => {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x
                    const dy = particles[i].y - particles[j].y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 100) {
                        ctx.beginPath()
                        ctx.strokeStyle = `hsla(200, 30%, 60%, ${0.08 * (1 - dist / 100)})`
                        ctx.lineWidth = 0.5
                        ctx.moveTo(particles[i].x, particles[i].y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.stroke()
                    }
                }
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            particles.forEach(p => {
                p.update(mouseRef.current)
                p.draw()
            })
            drawConnections()
            animFrameRef.current = requestAnimationFrame(animate)
        }

        const handleMouse = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY }
        }
        const handleMouseLeave = () => {
            mouseRef.current = { x: null, y: null }
        }

        window.addEventListener('resize', resize)
        window.addEventListener('mousemove', handleMouse)
        window.addEventListener('mouseleave', handleMouseLeave)
        animate()

        return () => {
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', handleMouse)
            window.removeEventListener('mouseleave', handleMouseLeave)
            cancelAnimationFrame(animFrameRef.current)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[1]"
            style={{ opacity: 0.6 }}
        />
    )
}
