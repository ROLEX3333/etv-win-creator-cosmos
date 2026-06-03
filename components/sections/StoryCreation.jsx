'use client'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

const WORLDS = [
  { label: 'Writers', detail: 'The first spark of light.', x:'10%', y:'18%' },
  { label: 'Directors', detail: 'Vision crystallises.', x:'72%', y:'22%' },
  { label: 'Producers', detail: 'Worlds take shape.', x:'18%', y:'62%' },
  { label: 'Cameras', detail: 'Light becomes language.', x:'58%', y:'70%' },
  { label: 'Film Sets', detail: 'Reality bends.', x:'82%', y:'56%' },
  { label: 'Studios', detail: 'Constellations of craft.', x:'34%', y:'40%' },
  { label: 'Theaters', detail: 'A million eyes look up.', x:'68%', y:'42%' },
  { label: 'OTT', detail: 'The screen has no edge.', x:'46%', y:'80%' },
]

export default function StoryCreation() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3, once: false })
  return (
    <section ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity:0, y: 30 }}
          animate={inView ? { opacity:1, y:0 } : { opacity:0, y:30 }}
          transition={{ duration: 1.4, ease:[0.7,0,0.3,1] }}
          className="text-center max-w-3xl mb-12"
        >
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase mb-5">Chapter 02 — Creation</div>
          <h2 className="font-serif-italic text-4xl md:text-7xl text-balance leading-[1]">
            Worlds emerge from <span className="gradient-text">particles</span>.
          </h2>
          <p className="text-white/55 mt-6 max-w-xl mx-auto">
            Every creator is a star. Every studio a constellation. Connected through streams of glowing energy — the architecture of imagination.
          </p>
        </motion.div>

        <div className="relative w-full max-w-6xl h-[55vh] hidden md:block">
          {WORLDS.map((w, i) => (
            <motion.div
              key={w.label}
              initial={{ opacity: 0, scale: 0.4, filter: 'blur(8px)' }}
              animate={inView ? { opacity:1, scale:1, filter:'blur(0)' } : { opacity:0, scale:.4 }}
              transition={{ delay: i * 0.12, duration: 1.0, ease:[0.7,0,0.3,1] }}
              style={{ left: w.x, top: w.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-cyan-300/30 via-violet-400/20 to-fuchsia-400/10 blur-2xl" />
                <div className="holo-border rounded-full px-4 py-2 text-[11px] font-mono-ui tracking-[.25em] uppercase relative">
                  {w.label}
                </div>
                <div className="mt-2 text-[10px] text-white/40 text-center font-mono-ui">{w.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
