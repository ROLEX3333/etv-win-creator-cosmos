'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const NODES = [
  { label: 'Creator',  x: 8,  y: 50 },
  { label: 'Content',  x: 28, y: 22 },
  { label: 'Platform', x: 52, y: 50 },
  { label: 'Viewers',  x: 76, y: 22 },
  { label: 'Revenue',  x: 92, y: 50 },
]

const EDGES = [
  [0,1], [1,2], [2,3], [3,4], [0,2], [2,4],
]

export default function OTTEcosystem() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3, once:false })
  return (
    <section id="ecosystem" ref={ref} className="relative h-[150vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity:0, y:30 }}
          animate={inView ? { opacity:1, y:0 } : { opacity:0, y:30 }}
          transition={{ duration: 1.2 }}
          className="text-center max-w-3xl mb-10"
        >
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase mb-4">Chapter 05 — The Living Ecosystem</div>
          <h2 className="font-serif-italic text-4xl md:text-7xl leading-[1] text-balance">
            Not a platform. <span className="gradient-text">A nervous system.</span>
          </h2>
          <p className="text-white/55 mt-5 max-w-xl mx-auto">
            Energy flows from creators to viewers — and value flows back. A living network powered by your stories.
          </p>
        </motion.div>

        <div className="relative w-full max-w-6xl h-[55vh]">
          <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="edgeGrad" x1="0" x2="1">
                <stop offset="0%" stopColor="#6FE3FF" stopOpacity="0"/>
                <stop offset="50%" stopColor="#8B5CF6" stopOpacity="1"/>
                <stop offset="100%" stopColor="#FF3DCB" stopOpacity="0"/>
              </linearGradient>
              <filter id="blur"><feGaussianBlur stdDeviation="0.4"/></filter>
            </defs>
            {EDGES.map(([a,b], i) => {
              const A = NODES[a], B = NODES[b]
              const midX = (A.x + B.x) / 2
              const midY = Math.min(A.y, B.y) - 10
              const d = `M ${A.x} ${A.y} Q ${midX} ${midY} ${B.x} ${B.y}`
              return (
                <g key={i}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="url(#edgeGrad)"
                    strokeWidth="0.35"
                    filter="url(#blur)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    transition={{ delay: i*0.2, duration: 2.0, ease:[0.7,0,0.3,1] }}
                  />
                  {/* Flowing energy packet */}
                  <motion.circle
                    r="0.7"
                    fill="#6FE3FF"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  >
                    <animateMotion dur={`${4 + i*0.4}s`} repeatCount="indefinite" path={d} />
                  </motion.circle>
                </g>
              )
            })}
          </svg>
          {NODES.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity:0, scale: 0.5 }}
              animate={inView ? { opacity:1, scale: 1 } : { opacity:0, scale:0.5 }}
              transition={{ delay: i*0.18 + 0.4, duration: 1.0, ease:[0.7,0,0.3,1] }}
              style={{ left: `${n.x}%`, top: `${n.y / 70 * 100}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-cyan-400/40 via-violet-500/20 to-fuchsia-500/10 blur-2xl" />
                <div className="relative w-3 h-3 rounded-full bg-white shadow-[0_0_22px_6px_rgba(139,92,246,.45)]" />
                <div className="mt-3 font-mono-ui text-[10px] tracking-[.3em] uppercase text-white/70 absolute left-1/2 -translate-x-1/2 whitespace-nowrap">{n.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
