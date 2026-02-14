import { use3DTilt } from '../hooks/use3DTilt'

export default function TiltCard({ children, className = '', intensity = 12, ...props }) {
    const { ref, style, glareStyle, onMouseMove, onMouseLeave } = use3DTilt(intensity)

    return (
        <div
            ref={ref}
            style={style}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            className={`relative ${className}`}
            {...props}
        >
            <div style={glareStyle} />
            {children}
        </div>
    )
}
