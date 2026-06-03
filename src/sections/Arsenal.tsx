import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TOOLS_LEFT = [
  { src: '/images/tool-1.jpg', name: 'React' },
  { src: '/images/tool-2.jpg', name: 'Three.js' },
  { src: '/images/tool-3.jpg', name: 'GSAP' },
]

const TOOLS_RIGHT = [
  { src: '/images/tool-4.jpg', name: 'Figma' },
  { src: '/images/tool-5.jpg', name: 'TypeScript' },
  { src: '/images/tool-6.jpg', name: 'Node.js' },
]

const ROW_SPEEDS = [-0.8, 0.6, -0.4, 0.8, -0.6, 0.4]

export default function Arsenal() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subheadRef = useRef<HTMLParagraphElement>(null)
  const leftRowsRef = useRef<HTMLDivElement[]>([])
  const rightRowsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Text entrance
      gsap.fromTo(
        headlineRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 85%' },
        }
      )

      gsap.fromTo(
        subheadRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 80%' },
        }
      )

      // Parallax rows
      const allRows = [...leftRowsRef.current, ...rightRowsRef.current]
      allRows.forEach((row, i) => {
        if (!row) return
        const speed = ROW_SPEEDS[i] || 0.5
        const direction = speed < 0 ? -1 : 1
        const offset = direction * 25
        const start = direction === -1 ? 'center bottom' : 'top bottom'
        const end = direction === -1 ? 'bottom top' : 'center top'

        const img = row.querySelector('.array-img') as HTMLElement
        const inner = row.querySelector('.array-img img') as HTMLElement

        if (img) {
          gsap.fromTo(
            img,
            { xPercent: -offset },
            {
              xPercent: offset,
              scrollTrigger: { trigger: row, start, end, scrub: 1.2 },
            }
          )
        }

        if (inner) {
          gsap.fromTo(
            inner,
            { xPercent: 15 * direction, scaleX: 1.1 },
            {
              xPercent: -15 * direction,
              scaleX: 1,
              scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
            }
          )
        }
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handleItemEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const item = e.currentTarget
    const img = item.querySelector('.array-img') as HTMLElement
    const title = item.querySelector('.array-title') as HTMLElement

    gsap.to(img, { scale: 0.85, duration: 1.2, ease: 'power4.out' })
    gsap.to(title, { yPercent: -100, duration: 1.2, ease: 'power4.out' })
  }

  const handleItemLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const item = e.currentTarget
    const img = item.querySelector('.array-img') as HTMLElement
    const title = item.querySelector('.array-title') as HTMLElement

    gsap.to(img, { scale: 1, duration: 0.8, ease: 'power3.out' })
    gsap.to(title, { yPercent: 0, duration: 0.8, ease: 'power3.out' })
  }

  return (
    <section
      ref={sectionRef}
      id="arsenal"
      className="relative w-full py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* Center Text */}
      <div className="relative z-10 text-center px-6 md:px-12 mb-16">
        <h2
          ref={headlineRef}
          className="font-display font-medium text-white leading-[1.05] tracking-[-0.02em] mb-4"
          style={{ fontSize: 'clamp(36px, 6vw, 96px)' }}
        >
          ARMED WITH PRECISION
        </h2>
        <p
          ref={subheadRef}
          className="font-body text-luminary-gray text-base md:text-lg"
        >
          A curated stack of modern technologies.
        </p>
      </div>

      {/* Parallax Image Array */}
      <div className="relative w-full" style={{ height: '80vh', minHeight: '500px' }}>
        {/* Left Side */}
        <div
          className="absolute top-0 left-0 w-1/2 h-full flex flex-col justify-center z-[1]"
          style={{ alignItems: 'flex-end' }}
        >
          {TOOLS_LEFT.map((tool, i) => (
            <div
              key={`left-${i}`}
              ref={(el) => { if (el) leftRowsRef.current[i] = el }}
              className="flex gap-6 md:gap-12 py-4"
              data-speed={ROW_SPEEDS[i]}
            >
              {[0, 1].map((j) => (
                <div
                  key={j}
                  className="relative flex-shrink-none cursor-pointer group"
                  style={{
                    width: '25vw',
                    maxWidth: '320px',
                    aspectRatio: '16/9',
                    perspective: '800px',
                    transformStyle: 'preserve-3d',
                  }}
                  onMouseEnter={handleItemEnter}
                  onMouseLeave={handleItemLeave}
                >
                  <div
                    className="array-img w-full h-full overflow-hidden rounded-lg"
                    style={{
                      backgroundColor: '#171717',
                      willChange: 'transform',
                    }}
                  >
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="w-full h-full object-cover"
                      style={{ willChange: 'transform' }}
                    />
                  </div>
                  <div
                    className="array-title absolute bottom-0 left-0 w-full p-4 font-display text-lg uppercase"
                    style={{
                      color: '#00FF94',
                      transformOrigin: '0% 0%',
                      willChange: 'transform',
                    }}
                  >
                    {tool.name}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Right Side */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full flex flex-col justify-center z-[1]"
          style={{ alignItems: 'flex-start' }}
        >
          {TOOLS_RIGHT.map((tool, i) => (
            <div
              key={`right-${i}`}
              ref={(el) => { if (el) rightRowsRef.current[i] = el }}
              className="flex gap-6 md:gap-12 py-4"
              data-speed={ROW_SPEEDS[i + 3]}
            >
              {[0, 1].map((j) => (
                <div
                  key={j}
                  className="relative flex-shrink-none cursor-pointer group"
                  style={{
                    width: '25vw',
                    maxWidth: '320px',
                    aspectRatio: '16/9',
                    perspective: '800px',
                    transformStyle: 'preserve-3d',
                  }}
                  onMouseEnter={handleItemEnter}
                  onMouseLeave={handleItemLeave}
                >
                  <div
                    className="array-img w-full h-full overflow-hidden rounded-lg"
                    style={{
                      backgroundColor: '#171717',
                      willChange: 'transform',
                    }}
                  >
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="w-full h-full object-cover"
                      style={{ willChange: 'transform' }}
                    />
                  </div>
                  <div
                    className="array-title absolute bottom-0 left-0 w-full p-4 font-display text-lg uppercase"
                    style={{
                      color: '#00FF94',
                      transformOrigin: '0% 0%',
                      willChange: 'transform',
                    }}
                  >
                    {tool.name}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
