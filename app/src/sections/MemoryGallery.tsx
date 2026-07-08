import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import imagesLoaded from 'imagesloaded'

const galleryImages = [
  '/images/card-polaroid.jpg',
  '/images/gallery-1.jpg',
  '/images/abstract-neural.jpg',
  '/images/gallery-2.jpg',
  '/images/app-ui.jpg',
  '/images/gallery-3.jpg',
  '/images/flow-mood.jpg',
  '/images/gallery-4.jpg',
  '/images/fiber-brain.jpg',
  '/images/hardware.jpg',
  '/images/card-polaroid.jpg',
  '/images/gallery-1.jpg',
]

export default function MemoryGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const wrap = wrapRef.current
    if (!section || !wrap) return

    const imgLoad = imagesLoaded(wrap, { background: true })

    imgLoad.on('always', () => {
      const columns = wrap.querySelectorAll<HTMLElement>('.gallery-column')

      columns.forEach((column, index) => {
        gsap.set(column, { willChange: 'transform' })

        const direction = index % 2 === 0 ? 1 : -1

        gsap.fromTo(
          column,
          {
            rotationX: 40,
            rotationZ: -10 * direction,
            yPercent: -20 * direction,
          },
          {
            rotationX: -40,
            rotationZ: 10 * direction,
            yPercent: 20 * direction,
            ease: 'none',
            scrollTrigger: {
              trigger: column,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )

        // Individual item reveals
        const items = column.querySelectorAll<HTMLElement>('.gallery-item')
        items.forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: 'top 90%',
            end: 'bottom 10%',
            onEnter: () => item.classList.add('visible'),
            onLeaveBack: () => item.classList.remove('visible'),
          })
        })
      })

      ScrollTrigger.refresh()
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  // Distribute images across 4 columns
  const columns: string[][] = [[], [], [], []]
  galleryImages.forEach((img, i) => {
    columns[i % 4].push(img)
  })

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative w-full bg-[#f5f5f5] py-24 md:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sticky Left Title */}
          <div className="lg:w-[25%] lg:sticky lg:top-32 lg:self-start">
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-medium text-black leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              灵感回声
            </h2>
            <p className="text-sm text-[#888888] mt-4 leading-relaxed max-w-xs">
              每一段语音胶囊，都是心流留下的痕迹。在这里，它们被唤醒、重组、成为新的创作起点。
            </p>
          </div>

          {/* Gallery Grid */}
          <div ref={wrapRef} className="lg:w-[75%]">
            <div className="gallery-container">
              {columns.map((col, colIdx) => (
                <div key={colIdx} className="gallery-column flex flex-col gap-6">
                  {col.map((img, imgIdx) => (
                    <div
                      key={imgIdx}
                      className="gallery-item"
                      style={{ height: 'var(--rheight)' }}
                    >
                      <img
                        src={img}
                        alt={`灵感回声 ${colIdx * 3 + imgIdx + 1}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
