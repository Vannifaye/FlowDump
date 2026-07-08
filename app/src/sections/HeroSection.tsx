import { useEffect, useRef, useState } from 'react'

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleCanPlay = () => {
      setVideoLoaded(true)
      video.play().catch(() => {})
    }

    video.addEventListener('canplaythrough', handleCanPlay)
    if (video.readyState >= 4) {
      handleCanPlay()
    }

    return () => {
      video.removeEventListener('canplaythrough', handleCanPlay)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-black"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: videoLoaded ? 1 : 0 }}
        src="/videos/hero-bg.mp4"
        muted
        loop
        playsInline
      />

      {/* Loading overlay */}
      <div
        className="absolute inset-0 bg-black transition-opacity duration-1000"
        style={{ opacity: videoLoaded ? 0 : 1, pointerEvents: videoLoaded ? 'none' : 'auto' }}
      />

      {/* Liquid Glass Capsule Container */}
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div
          className="liquid-glass-capsule relative flex flex-col items-center justify-center text-center px-8 py-16 md:px-16 md:py-24 max-w-2xl w-full"
          style={{ borderRadius: '48px' }}
        >
          <h1
            className="text-3xl md:text-5xl lg:text-6xl font-medium text-white mb-6 leading-tight"
            style={{ letterSpacing: '-0.02em', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
          >
            释放你脑中多余的重量
          </h1>
          <p
            className="text-base md:text-lg text-white/70 mb-10 max-w-md leading-relaxed"
            style={{ textShadow: '0 1px 10px rgba(0,0,0,0.5)' }}
          >
            捕捉瞬间，构建永恒。FlowDump 将零散的思绪转化为清晰的结构。
          </p>
          <button className="cta-btn">开启心流</button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #000000)',
        }}
      />
    </section>
  )
}
