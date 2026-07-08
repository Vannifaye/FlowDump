import { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LiquidGlassNav from './sections/LiquidGlassNav'
import HeroSection from './sections/HeroSection'
import ManifestoSection from './sections/ManifestoSection'
import TopologyCanvas from './sections/TopologyCanvas'
import MemoryGallery from './sections/MemoryGallery'
import HardwareTeaser from './sections/HardwareTeaser'
import Footer from './sections/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf as any)
    }
  }, [])

  const scrollTo = (target: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.5 })
    }
  }

  return (
    <div>
      <LiquidGlassNav scrollTo={scrollTo} />
      <HeroSection />
      <ManifestoSection />
      <TopologyCanvas />
      <MemoryGallery />
      <HardwareTeaser />
      <Footer />
    </div>
  )
}

export default App
