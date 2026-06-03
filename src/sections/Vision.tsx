import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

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

      gsap.fromTo(
        headlineRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 80%' },
        }
      )

      gsap.fromTo(
        bodyRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 75%' },
        }
      )

      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 70%' },
        }
      )

      gsap.fromTo(
        imageRef.current,
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 80%' },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="section-vision relative w-full py-20 md:py-32"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 md:gap-8 items-center">
          {/* Left Content */}
          <div className="w-full md:w-[45%]">
            <span
              ref={labelRef}
              className="inline-block font-body text-xs uppercase tracking-[0.15em] mb-8"
              style={{ color: '#969696' }}
            >
              FEATURED
            </span>

            <h2
              ref={headlineRef}
              className="font-display font-medium leading-[1.05] tracking-[-0.02em] mb-8"
              style={{ fontSize: 'clamp(36px, 6vw, 96px)', color: '#ffffff' }}
            >
              Shaping the unseen forces of the web.
            </h2>

            <p
              ref={bodyRef}
              className="font-body text-base leading-relaxed mb-10 max-w-md"
              style={{ color: '#0A0A0A', opacity: 0.7 }}
            >
              A deep dive into crafting immersive digital experiences that merge cutting-edge
              technology with human-centered design. Every interaction is intentional, every pixel
              is purposeful.
            </p>

            <button
              ref={ctaRef}
              className="group relative font-body text-sm uppercase tracking-wider pb-1"
              style={{ color: '#0A0A0A' }}
            >
              <span className="relative">
                Discover Project
                <span className="absolute bottom-0 left-0 w-full h-px bg-current origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-500" />
                <span className="absolute bottom-0 left-0 w-full h-px bg-current origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
              </span>
            </button>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-[55%]">
            <div
              ref={imageRef}
              className="relative overflow-hidden rounded-2xl group cursor-pointer"
            >
              <img
                src="/images/featured-project-1.jpg"
                alt="Featured Project Dashboard"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
