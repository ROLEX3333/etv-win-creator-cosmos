'use client'
import { useRef } from 'react'

export default function PremiumLogo({ className = '', imageClass = '' }) {
  const containerRef = useRef(null)

  // Pure, ultra-sharp, isolated logo rendering. No blur, no bloom, no particles.
  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{
        isolation: 'isolate', // Render on own layer, strictly above all canvas effects
        transform: 'translateZ(0)', // Force hardware acceleration
        willChange: 'transform',
      }}
    >
      <img 
        src="/etv-win-logo.png" 
        alt="ETV WIN" 
        className={imageClass}
        style={{
          // Premium crisp rendering
          imageRendering: 'high-quality',
          WebkitFontSmoothing: 'antialiased',
          display: 'block',
          // Very subtle structural shadow to separate from background, no "glow"
          filter: 'drop-shadow(0px 4px 12px rgba(0, 0, 0, 0.4))', 
          // Optical centering adjustment if needed (depending on logo whitespace)
          // transform: 'translateY(-2%)' 
        }}
      />
    </div>
  )
}
