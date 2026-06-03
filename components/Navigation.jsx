'use client'
import { motion } from 'framer-motion'
import PremiumLogo from './PremiumLogo'

export default function Navigation() {
  return (
    <motion.header
      initial={{ y:-20, opacity:0 }}
      animate={{ y:0, opacity:1 }}
      transition={{ delay: 2.4, duration: 1.2, ease: [0.7,0,0.3,1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-5 flex items-center justify-between mix-blend-difference text-white"
    >
      <div className="flex items-center gap-2">
        <PremiumLogo imageClass="h-6 md:h-8 w-auto" />
      </div>
      <nav className="hidden md:flex items-center gap-10 text-[11px] font-mono-ui tracking-[.3em] uppercase">
        <a href="#universe" className="opacity-70 hover:opacity-100 transition">Universe</a>
        <a href="#journey" className="opacity-70 hover:opacity-100 transition">Journey</a>
        <a href="#portal" className="opacity-70 hover:opacity-100 transition">Portal</a>
        <a href="#ecosystem" className="opacity-70 hover:opacity-100 transition">Ecosystem</a>
      </nav>
      <a href="#reveal" className="text-[11px] font-mono-ui tracking-[.3em] uppercase border border-white/40 rounded-full px-4 py-2 hover:bg-white hover:text-black transition">
        Become a Creator
      </a>
    </motion.header>
  )
}
