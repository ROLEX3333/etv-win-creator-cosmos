'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Upload, BarChart3, Wallet, Globe2, Tv2 } from 'lucide-react'

const PANELS = [
  { icon: Upload,     title: 'Upload',          metric: '12.4 TB', sub: 'streaming today', glow:'from-cyan-300/60' },
  { icon: BarChart3,  title: 'Analytics',       metric: '24.8M',   sub: 'views / 24h',      glow:'from-violet-400/60' },
  { icon: Wallet,     title: 'Revenue',         metric: '$3.21M',  sub: 'paid to creators', glow:'from-fuchsia-400/60' },
  { icon: Globe2,     title: 'Audience Reach',  metric: '184',     sub: 'countries live',   glow:'from-amber-300/60' },
  { icon: Tv2,        title: 'OTT Distribution',metric: '7',       sub: 'platform endpoints', glow:'from-emerald-300/60' },
]

export default function ProducerPortal() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25, once: false })
  return (
    <section id="portal" ref={ref} className="relative h-[180vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity:0, y:30 }}
          animate={inView ? { opacity:1, y:0 } : { opacity:0, y:30 }}
          transition={{ duration: 1.2, ease:[0.7,0,0.3,1] }}
          className="text-center max-w-3xl mb-10"
        >
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase mb-4">Chapter 04 — Producer Portal</div>
          <h2 className="font-serif-italic text-4xl md:text-7xl leading-[1] text-balance">
            A <span className="gradient-text">dimensional portal</span> for producers.
          </h2>
          <p className="text-white/55 mt-5 max-w-xl mx-auto">Step through and command your entire universe — uploads, analytics, revenue, audience and distribution — in one holographic surface.</p>
        </motion.div>

        <div className="relative w-full max-w-6xl">
          {/* Portal glow background */}
          <div className="absolute -inset-x-20 -inset-y-40 bg-gradient-radial from-violet-500/20 via-cyan-400/10 to-transparent blur-3xl pointer-events-none" />

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 relative">
            {PANELS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity:0, y:30, rotateX:-12 }}
                animate={inView ? { opacity:1, y:0, rotateX:0 } : { opacity:0, y:30 }}
                transition={{ delay: 0.1 + i*0.12, duration: 1.0, ease:[0.7,0,0.3,1] }}
                className="holo-border rounded-2xl p-5 relative overflow-hidden scanlines aspect-[4/5] flex flex-col justify-between"
              >
                <div className={`absolute -inset-1 bg-gradient-to-br ${p.glow} to-transparent opacity-30 blur-2xl pointer-events-none`} />
                <div className="relative z-10 flex items-center justify-between">
                  <p.icon className="w-4 h-4 text-white/80" strokeWidth={1.5} />
                  <div className="text-[9px] font-mono-ui tracking-[.3em] text-white/40 uppercase">live</div>
                </div>
                <div className="relative z-10">
                  <div className="font-serif-italic text-3xl md:text-4xl text-white">{p.metric}</div>
                  <div className="text-[10px] font-mono-ui tracking-[.3em] uppercase text-white/40 mt-1">{p.sub}</div>
                  <div className="mt-4 text-[11px] font-mono-ui tracking-[.3em] uppercase text-white/80">{p.title}</div>
                </div>
                <div className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
              </motion.div>
            ))}
          </div>

          {/* Holographic floor reflection */}
          <div className="mt-6 h-24 bg-gradient-to-b from-white/[.04] to-transparent rounded-2xl blur-md" />
        </div>
      </div>
    </section>
  )
}
