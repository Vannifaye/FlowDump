import { useState, useEffect } from 'react'

interface LiquidGlassNavProps {
  scrollTo: (target: string) => void
}

export default function LiquidGlassNav({ scrollTo }: LiquidGlassNavProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: '心流捕获', target: '#hero' },
    { label: 'AI 拓扑', target: '#topology' },
    { label: '灵感画廊', target: '#gallery' },
    { label: '获取内测', target: '#hardware' },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.2)',
        backdropFilter: 'blur(16px) saturate(140%)',
        WebkitBackdropFilter: 'blur(16px) saturate(140%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <nav className="flex items-center justify-between px-6 lg:px-12 py-4 max-w-[1440px] mx-auto">
        <button
          onClick={() => scrollTo('#hero')}
          className="text-white text-lg font-medium tracking-tight"
        >
          FlowDump
        </button>

        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollTo(item.target)}
              className="nav-capsule-btn"
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
