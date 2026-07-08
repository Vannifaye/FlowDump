import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function HardwareTeaser() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        opacity: 0,
        x: -60,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      })
      gsap.from(textRef.current, {
        opacity: 0,
        x: 60,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hardware"
      ref={sectionRef}
      className="relative w-full bg-black py-32 md:py-48"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Product Image */}
          <div
            ref={imageRef}
            className="lg:w-1/2 flex items-center justify-center"
          >
            <img
              src="/images/hardware.jpg"
              alt="FlowDump 极简录音硬件"
              className="max-w-full h-auto"
              style={{ maxHeight: '600px', objectFit: 'contain' }}
            />
          </div>

          {/* Copy */}
          <div ref={textRef} className="lg:w-1/2">
            <p className="text-xs uppercase tracking-widest text-[#888888] mb-6">
              HARDWARE
            </p>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-8 leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              降噪，降繁
            </h2>
            <p
              className="text-lg text-[#cccccc] leading-relaxed mb-10 max-w-md"
              style={{ lineHeight: '1.75' }}
            >
              纯粹的倾倒，不需要任何多余的按钮。FlowDump 硬件专为心流时刻设计，无感佩戴，一键语音捕获，防水硅胶材质让你在任何场景下都能自由表达。
            </p>
            <button className="cta-btn">探索硬件</button>
          </div>
        </div>
      </div>
    </section>
  )
}
