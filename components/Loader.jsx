'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PremiumLogo from './PremiumLogo'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let p = 0
    const id = setInterval(() => {
      p += Math.random() * 9 + 3
      if (p >= 100) {
        p = 100
        clearInterval(id)
        setTimeout(() => setDone(true), 700)
      }
      setProgress(Math.floor(p))
    }, 90)
    return () => clearInterval(id)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.1, ease: [0.7,0,0.3,1] } }}
          className="fixed inset-0 z-[100] bg-[#03050B] flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity:0, y: 12 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration: 1.2 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/40 uppercase">Initialising Universe</div>
            <div className="flex items-center justify-center">
              <PremiumLogo imageClass="h-16 md:h-24 w-auto" />
            </div>
            <div className="w-[260px] md:w-[420px] h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: .15 }}
              />
            </div>
            <div className="font-mono-ui text-[10px] tracking-[.4em] text-white/50">{String(progress).padStart(3,'0')} / 100</div>
          </motion.div>

          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 text-[10px] font-mono-ui tracking-[.4em] text-white/30 uppercase"
          >
            A Producer-First OTT Platform
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
