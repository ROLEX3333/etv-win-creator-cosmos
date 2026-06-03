'use client'
import { useEffect } from 'react'
import { useScrollStore } from '@/lib/scrollStore'
import Hero from '@/components/sections/Hero'
import StoryCreation from '@/components/sections/StoryCreation'
import CreatorJourney from '@/components/sections/CreatorJourney'
import ProducerPortal from '@/components/sections/ProducerPortal'
import OTTEcosystem from '@/components/sections/OTTEcosystem'
import GlobalDistribution from '@/components/sections/GlobalDistribution'
import FinalReveal from '@/components/sections/FinalReveal'

export default function Home() {
  const setProgress = useScrollStore((state) => state.setProgress)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll <= 0) return
      const p = window.scrollY / totalScroll
      setProgress(p)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [setProgress])

  return (
    /* ✅ FIXED: Removed overflow-x-hidden from here */
    <main className="relative z-10 w-full">
      <Hero />
      <StoryCreation />
      <CreatorJourney />
      <ProducerPortal />
      <OTTEcosystem />
      <GlobalDistribution />
      <FinalReveal />
    </main>
  )
}