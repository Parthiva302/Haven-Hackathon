export function triggerConfetti() {
    const colors = ['#f59e0b', '#8b5cf6', '#ec4899', '#10b981', '#3b82f6', '#f97316']
    const count = 50

    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div')
        confetti.className = 'confetti-piece'
        confetti.style.left = Math.random() * 100 + 'vw'
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
        confetti.style.animationDuration = (2 + Math.random() * 2) + 's'
        confetti.style.animationDelay = Math.random() * 0.5 + 's'
        confetti.style.width = (6 + Math.random() * 8) + 'px'
        confetti.style.height = (6 + Math.random() * 8) + 'px'
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px'
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`
        document.body.appendChild(confetti)

        setTimeout(() => confetti.remove(), 4000)
    }
}
