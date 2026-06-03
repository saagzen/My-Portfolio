import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    title: 'Web Design',
    desc: 'Crafting visually stunning, user-centric interfaces that captivate and convert. From wireframes to pixel-perfect implementations.',
  },
  {
    num: '02',
    title: 'Development',
    desc: 'Building robust, scalable applications with modern frameworks. Performance-optimized code that powers exceptional experiences.',
  },
  {
    num: '03',
    title: 'Motion',
    desc: 'Bringing interfaces to life with purposeful animation. Micro-interactions, scroll-driven narratives, and cinematic transitions.',
  },
  {
    num: '04',
    title: 'Strategy',
    desc: 'Aligning digital presence with business goals. User research, information architecture, and data-driven decision making.',
  },
]

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        labelRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 85%' },
        }
      )

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: { trigger: section, start: 'top 75%' },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="relative w-full py-20 md:py-32"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <span
          ref={labelRef}
          className="inline-block font-body text-xs uppercase tracking-[0.15em] mb-12"
          style={{ color: '#969696' }}
        >
          SERVICES
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={service.num}
              ref={(el) => { if (el) cardsRef.current[i] = el }}
              className="group p-6 md:p-8 rounded-lg cursor-default transition-all duration-[400ms]"
              style={{
                backgroundColor: '#E0DCD1',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.backgroundColor = '#00FF94'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.backgroundColor = '#E0DCD1'
              }}
            >
              <span
                className="block font-display text-5xl md:text-6xl font-medium mb-6 transition-colors duration-400"
                style={{ color: '#0A0A0A', opacity: 0.15 }}
              >
                {service.num}
              </span>
              <h3
                className="font-display text-xl md:text-2xl font-medium mb-4"
                style={{ color: '#0A0A0A' }}
              >
                {service.title}
              </h3>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: '#0A0A0A', opacity: 0.6 }}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
