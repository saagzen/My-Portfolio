import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    title: 'Nexus Dashboard',
    category: ['UI/UX', 'Development'],
    year: '2024',
    image: '/images/project-1.jpg',
  },
  {
    title: 'Luxe Commerce',
    category: ['E-Commerce', 'Design'],
    year: '2024',
    image: '/images/project-2.jpg',
  },
  {
    title: 'Prism Render',
    category: ['3D', 'WebGL'],
    year: '2023',
    image: '/images/project-3.jpg',
  },
  {
    title: 'Pulse Fitness',
    category: ['Mobile', 'App Design'],
    year: '2023',
    image: '/images/project-4.jpg',
  },
  {
    title: 'Waveform',
    category: ['Generative', 'Creative'],
    year: '2023',
    image: '/images/project-5.jpg',
  },
  {
    title: 'Stack Analytics',
    category: ['SaaS', 'Development'],
    year: '2022',
    image: '/images/project-6.jpg',
  },
]

export default function Archive() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const itemsRef = useRef<HTMLDivElement[]>([])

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

      itemsRef.current.forEach((item, i) => {
        if (!item) return
        gsap.fromTo(
          item,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: { trigger: item, start: 'top 90%' },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="archive"
      className="relative w-full py-20 md:py-32"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <span
          ref={labelRef}
          className="inline-block font-body text-xs uppercase tracking-[0.15em] text-luminary-gray mb-12"
        >
          SELECTED WORK
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              ref={(el) => { if (el) itemsRef.current[i] = el }}
              className="group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden rounded-xl mb-5" style={{ aspectRatio: '4/3' }}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
              </div>

              {/* Meta */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-white mb-2 group-hover:text-luminary-green transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.category.map((cat) => (
                      <span
                        key={cat}
                        className="font-body text-xs text-luminary-gray uppercase tracking-wider"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="font-body text-sm text-luminary-gray shrink-0">
                  {project.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
