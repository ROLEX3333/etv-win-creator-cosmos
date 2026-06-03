'use client'
import SmoothScroll from '@/components/SmoothScroll'
import Loader from '@/components/Loader'
import Navigation from '@/components/Navigation'
import UniverseCanvas from '@/components/scene/UniverseCanvas'

export function Providers({ children }) {
  return (
    <SmoothScroll>
      <Loader />
      <Navigation />
      <UniverseCanvas />
      {children}
    </SmoothScroll>
  )
}
