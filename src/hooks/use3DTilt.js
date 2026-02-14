import { useState, useRef, useCallback } from 'react'

export function use3DTilt(intensity = 15) {
    const ref = useRef(null)
    const [transform, setTransform] = useState({
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        glareX: 50,
        glareY: 50,
        glareOpacity: 0,
    })

    const handleMouseMove = useCallback((e) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = ((y - centerY) / centerY) * -intensity
        const rotateY = ((x - centerX) / centerX) * intensity

        setTransform({
            rotateX,
            rotateY,
            scale: 1.05,
            glareX: (x / rect.width) * 100,
            glareY: (y / rect.height) * 100,
            glareOpacity: 0.15,
        })
    }, [intensity])

    const handleMouseLeave = useCallback(() => {
        setTransform({
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            glareX: 50,
            glareY: 50,
            glareOpacity: 0,
        })
    }, [])

    const style = {
        transform: `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg) scale(${transform.scale})`,
        transition: 'transform 0.15s ease-out',
    }

    const glareStyle = {
        background: `radial-gradient(circle at ${transform.glareX}% ${transform.glareY}%, rgba(255,255,255,${transform.glareOpacity}), transparent 60%)`,
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        pointerEvents: 'none',
        zIndex: 10,
    }

    return {
        ref,
        style,
        glareStyle,
        onMouseMove: handleMouseMove,
        onMouseLeave: handleMouseLeave,
    }
}
