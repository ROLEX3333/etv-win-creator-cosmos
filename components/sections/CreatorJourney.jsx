'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const STAGES = [
  { label: 'Dream', copy: 'A whisper. A spark. A scene replayed in your mind.' },
  { label: 'Write', copy: 'Pen meets paper. The blueprint of the impossible.' },
  { label: 'Create', copy: 'Storyboards, scores, scenes — the world takes form.' },
  { label: 'Produce', copy: 'Sound, light, performance — alchemy on set.' },
  { label: 'Upload', copy: 'A single keystroke launches galaxies of pixels.' },
  { label: 'Publish', copy: 'Your universe goes live across the cosmos.' },
  { label: 'Audience', copy: 'Millions tune in. Worlds become shared memory.' },
  { label: 'Revenue', copy: 'Streams of energy return to the creator.' },
  { label: 'Success', copy: 'You are not a creator anymore. You are a constellation.' },
]

export default function CreatorJourney() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  // Total height of the scrollable section
  // 9 stages, we want to scroll 8 of them up.
  // So we translate the wrapper from 0 to -800vh.
  const wrapperY = useTransform(scrollYProgress, [0, 1], ['0vh', `-${(STAGES.length - 1) * 100}vh`])

  return (
    <section id="journey" ref={ref} className="relative" style={{ height: `${STAGES.length * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Fixed Title at Top */}
        <div className="absolute left-1/2 -translate-x-1/2 top-16 text-center z-10 w-full">
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase mb-3">Chapter 03 — The Creator's Path</div>
          <h2 className="font-serif-italic text-3xl md:text-5xl gradient-text">From dream to legacy</h2>
        </div>

        {/* Vertical line (Fixed) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-40 bottom-20 w-[1px] bg-gradient-to-b from-white/0 via-white/30 to-white/0 z-0" />

        {/* Scrolling Wrapper */}
        <motion.div style={{ y: wrapperY }} className="relative w-full max-w-6xl mx-auto shrink-0">
          {STAGES.map((s, i) => (
            <Stage
              key={s.label}
              index={i}
              total={STAGES.length}
              scrollYProgress={scrollYProgress}
              data={s}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Stage({ index, total, scrollYProgress, data }) {
  // centerP is when this stage should be exactly in the center of the screen
  const centerP = total > 1 ? index / (total - 1) : 0
  const step = total > 1 ? 1 / (total - 1) : 1

  // We want to fade in from the previous stage, peak at center, and fade out to the next.
  // By using [0, 1, 0], we ensure only one is fully visible, and they never overlap.
  const opacity = useTransform(
    scrollYProgress,
    [centerP - step, centerP - step * 0.2, centerP, centerP + step * 0.2, centerP + step],
    [0, 0, 1, 0, 0]
  )

  const scale = useTransform(
    scrollYProgress,
    [centerP - step, centerP, centerP + step],
    [0.85, 1, 0.85]
  )

  const isLeft = index % 2 === 0

  return (
    <motion.div
      style={{ opacity, scale }}
      className={`relative h-[100vh] w-full flex items-center ${isLeft ? 'justify-start' : 'justify-end'} pointer-events-none`}
    >
      <div className={`w-full md:w-[44%] ${isLeft ? 'pr-10 text-right md:pr-16' : 'pl-10 md:pl-16'} relative z-10`}>
        <div className="font-mono-ui text-[10px] tracking-[.4em] uppercase mb-2 text-white">
          0{index + 1} / {String(total).padStart(2, '0')}
        </div>

        <h3 className="font-serif-italic text-4xl md:text-6xl gradient-text leading-[1]">
          {data.label}
        </h3>

        <p className={`mt-3 text-white text-sm md:text-base max-w-md ${isLeft ? 'ml-auto' : 'mr-auto'}`}>
          {data.copy}
        </p>
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div
          className="w-3 h-3 rounded-full bg-white shadow-[0_0_30px_8px_rgba(111,227,255,0.6)] scale-125"
        />
      </div>
    </motion.div>
  )
}
