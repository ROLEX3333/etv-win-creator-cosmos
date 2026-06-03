'use client'
import { motion } from 'framer-motion'
import PremiumLogo from '../PremiumLogo'

export default function Hero() {
  return (
    <section id="universe" className="relative h-[120vh] flex items-center justify-center">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 2.0, duration: 2.0, ease: [0.7,0,0.3,1] }}
          className="flex flex-col items-center gap-6"
        >
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase">Chapter 01 — The Dream</div>
          <div className="flex items-center justify-center my-4">
            <PremiumLogo imageClass="h-16 md:h-24 w-auto" />
          </div>
          <h1 className="font-serif-italic text-5xl md:text-8xl lg:text-9xl text-balance leading-[.95] max-w-5xl">
            <span className="block opacity-90">Every Story</span>
            <span className="block text-white">Begins With</span>
            <span className="block gradient-text">A Dream.</span>
          </h1>
          <p className="max-w-xl text-white/55 text-sm md:text-base font-light tracking-wide mt-4">
            A producer-first OTT platform where filmmakers, directors and studios
            transform imagination into living worlds — distributed across every screen, every continent.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 1.4 }}
          className="absolute bottom-10 flex flex-col items-center gap-3"
        >
          <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase">Scroll to enter</div>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  )
}
