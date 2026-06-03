'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Smartphone, Tablet, Monitor, Tv, Cast } from 'lucide-react'

const DEVICES = [
  { dIcon: Smartphone, label: 'Mobile' },
  { dIcon: Cast,       label: 'Android TV' },
  { dIcon: Tv,         label: 'Smart TV' },
  { dIcon: Monitor,    label: 'Web' },
  { dIcon: Tablet,     label: 'Tablet' },
]

export default function GlobalDistribution() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3, once: false })
  return (
    <section ref={ref} className="relative h-[150vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity:0, y:30 }}
          animate={inView ? { opacity:1, y:0 } : { opacity:0, y:30 }}
          transition={{ duration: 1.2 }}
          className="text-center max-w-3xl mb-10"
        >
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase mb-4">Chapter 06 — Everywhere</div>
          <h2 className="font-serif-italic text-4xl md:text-7xl leading-[1] text-balance">
            One story. <span className="gradient-text">Every screen.</span>
          </h2>
          <p className="text-white/55 mt-5 max-w-xl mx-auto">
            Mobile, Tablet, Web, Smart TV, Android TV — your audience finds you wherever they look up.
          </p>
        </motion.div>

        <div className="relative w-full max-w-5xl h-[50vh]">
          {/* Central globe */}
          <motion.div
            initial={{ opacity:0, scale:0.6 }}
            animate={inView ? { opacity:1, scale:1 } : { opacity:0, scale:0.6 }}
            transition={{ duration: 1.6, ease:[0.7,0,0.3,1] }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative w-44 h-44 md:w-64 md:h-64 rounded-full holo-border overflow-hidden scanlines">
              <div className="absolute inset-0 bg-gradient-radial from-cyan-300/30 via-violet-500/20 to-transparent" />
              <div className="absolute inset-4 rounded-full border border-white/15" />
              <div className="absolute inset-10 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full border border-white/5" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="absolute left-1/2 top-1/2 w-px h-1/2 bg-gradient-to-b from-white/30 to-transparent origin-top" style={{ transform: `translate(-50%,0) rotate(${i*30}deg)` }} />
                ))}
              </motion.div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono-ui text-[9px] tracking-[.4em] uppercase text-white/60">ETV WIN · CDN</div>
            </div>
          </motion.div>

          {/* Devices around */}
          {DEVICES.map((d, i) => {
            const angle = (i / DEVICES.length) * Math.PI * 2 - Math.PI / 2
            const radius = 38 // % of container
            const x = 50 + Math.cos(angle) * radius
            const y = 50 + Math.sin(angle) * radius * 0.85
            const IconComponent = d.dIcon
            return (
              <motion.div
                key={d.label}
                initial={{ opacity:0, scale:0.5 }}
                animate={inView ? { opacity:1, scale:1 } : { opacity:0, scale:0.5 }}
                transition={{ delay: 0.4 + i*0.15, duration: 1.0, ease:[0.7,0,0.3,1] }}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div className="holo-border rounded-2xl px-4 py-3 flex flex-col items-center gap-2 min-w-[110px]">
                  <IconComponent className="w-5 h-5 text-white/85" strokeWidth={1.5} />
                  <div className="font-mono-ui text-[10px] tracking-[.3em] uppercase text-white/70">{d.label}</div>
                </div>
                {/* Energy line to center */}
                <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" width="600" height="600" style={{ overflow:'visible' }}>
                  <line x1="0" y1="0" x2={`${(50-x)*6}`} y2={`${(50-y)*6}`} stroke="url(#edgeGrad2)" strokeWidth="1" />
                </svg>
              </motion.div>
            )
          })}
          <svg width="0" height="0">
            <defs>
              <linearGradient id="edgeGrad2" x1="0" x2="1">
                <stop offset="0%" stopColor="#6FE3FF" stopOpacity="0.7"/>
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  )
}
