'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'

/*
 * Premium ETV WIN Logo — Interstellar-style Cinematic Effect
 * 
 * Features:
 *  - Infinite-resolution SVG
 *  - Subtle cosmic glow pulse every 7s
 *  - Soft light sweep every 11s
 *  - Fully visible at all times
 *  - Max scale variance of 2%
 */

const SIZES = {
  sm: { height: '28px' },
  md: { height: '64px' },
  lg: { height: '96px' },
  xl: { height: '160px' },
}

export default function EtvWinLogo({
  size = 'md',
  className = '',
}) {
  const containerRef = useRef(null)
  const dims = SIZES[size] || SIZES.md

  return (
    <div
      ref={containerRef}
      className={`etv-logo-container relative inline-flex items-center justify-center ${className}`}
      style={{
        height: dims.height,
        isolation: 'isolate',
        imageRendering: 'auto',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Cinematic cosmic glow pulse — behind logo (7s loop, max 2% scale) */}
      <motion.div
        className="etv-logo-bloom absolute inset-0 pointer-events-none"
        style={{
          filter: 'blur(35px)',
          zIndex: 0,
        }}
        animate={{
          opacity: [0.15, 0.40, 0.15],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 7, // 6-8 seconds
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          {/* Subtle star-like color gradient mimicking distant energy */}
          <rect width="320" height="80" rx="16" fill="url(#cosmicGrad)" />
          <defs>
            <linearGradient id="cosmicGrad" x1="0" y1="40" x2="320" y2="40">
              <stop offset="0%" stopColor="#4A90E2" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Main SVG logo — fully visible, crisp at all times */}
      <div className="etv-logo-mark relative" style={{ zIndex: 2, height: '100%' }}>
        <svg
          viewBox="0 0 320 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            height: '100%',
            width: 'auto',
            display: 'block',
            filter: 'url(#logoEdgeGlow)',
          }}
          role="img"
          aria-label="ETV WIN"
        >
          <defs>
            {/* Extremely subtle sub-pixel edge glow */}
            <filter id="logoEdgeGlow" x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="blur" />
              <feFlood floodColor="#ffffff" floodOpacity="0.1" result="glowColor" />
              <feComposite in="glowColor" in2="blur" operator="in" result="softGlow" />
              <feMerge>
                <feMergeNode in="softGlow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Volumetric light gradient for text */}
            <linearGradient id="logoFill" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E8EAED" />
            </linearGradient>
          </defs>

          {/* Play button triangle */}
          <path
            d="M8 16 L32 40 L8 64 Z"
            fill="#E53935"
            stroke="none"
          />

          {/* "etv" text */}
          <text
            x="46"
            y="57"
            fontFamily="'Space Grotesk', 'Inter', system-ui, sans-serif"
            fontSize="48"
            fontWeight="700"
            fill="url(#logoFill)"
            letterSpacing="-1"
          >etv</text>

          {/* "win" text */}
          <text
            x="166"
            y="57"
            fontFamily="'Space Grotesk', 'Inter', system-ui, sans-serif"
            fontSize="48"
            fontWeight="300"
            fill="url(#logoFill)"
            letterSpacing="1"
          >win</text>
        </svg>

        {/* Soft light sweep overlay (11s loop) */}
        <div
          className="etv-logo-shimmer absolute inset-0 pointer-events-none overflow-hidden"
          style={{ zIndex: 3, borderRadius: 'inherit' }}
        >
          <motion.div
            className="absolute top-0 bottom-0 w-[120px]"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
              transform: 'skewX(-20deg)',
            }}
            animate={{
              left: ['-50%', '150%'],
            }}
            transition={{
              duration: 11, // 10-12 seconds
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      </div>
    </div>
  )
}
