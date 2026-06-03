'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import PremiumLogo from '../PremiumLogo'

export default function FinalReveal() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4, once: false })
  return (
    <section id="reveal" ref={ref} className="relative h-[160vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity:0, scale: 0.92, filter:'blur(12px)' }}
          animate={inView ? { opacity:1, scale:1, filter:'blur(0)' } : { opacity:0, scale:0.92 }}
          transition={{ duration: 1.8, ease:[0.7,0,0.3,1] }}
          className="flex flex-col items-center gap-6"
        >
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase">Chapter 07 — The Reveal</div>
          <div className="flex items-center justify-center">
            <PremiumLogo imageClass="h-20 md:h-32 lg:h-40 w-auto" />
          </div>
          <p className="font-serif-italic text-2xl md:text-4xl text-white/85 max-w-3xl text-balance">
            Producer-first OTT platform powered by ETV WIN.
          </p>
          <p className="text-white/55 max-w-xl mx-auto text-sm md:text-base">
            A producer-first OTT platform built by creators, for creators. Upload your universe. We’ll distribute it across every screen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <a href="#" className="holo-border rounded-full px-7 py-3 font-mono-ui text-[11px] tracking-[.3em] uppercase hover:bg-white hover:text-black transition">Become a Producer</a>
            <a href="#universe" className="holo-border rounded-full px-7 py-3 font-mono-ui text-[11px] tracking-[.3em] uppercase hover:bg-white hover:text-black transition">Explore the Universe</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
