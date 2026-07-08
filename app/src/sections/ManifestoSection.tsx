import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(labelRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      })
      gsap.from(textRef.current, {
        opacity: 0,
        y: 40,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black py-32 md:py-48"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="max-w-xl ml-0 md:ml-[8%]">
          <p
            ref={labelRef}
            className="text-xs md:text-sm uppercase tracking-widest text-[#888888] mb-8"
          >
            FOR CREATORS & THINKERS.
          </p>
          <p
            ref={textRef}
            className="text-lg md:text-2xl text-[#cccccc] leading-relaxed"
            style={{ lineHeight: '1.75' }}
          >
            拒绝在灵感最汹涌的时刻拿起冰冷的键盘。FlowDump 采用极致无感的倾倒设计，洗澡、散步、Vibe Coding 时，只需开口，剩下的交给我们。
          </p>
        </div>
      </div>
    </section>
  )
}
