import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 })

    tl.fromTo(
      titleRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
    )
    .fromTo(
      subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(
      ctaRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    )
  }, [])

  const scrollToWork = () => {
    const el = document.querySelector('#vision')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-start overflow-hidden"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.7 }}
      >
        <source src="/videos/mannequin-walk-loop.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay for text readability */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.4) 40%, rgba(10,10,10,0.1) 70%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 pt-[20vh] max-w-[1400px]">
        <h1
  ref={titleRef}
  className="font-display text-white leading-[1.15] tracking-tight mb-8"
>
  <span 
    style={{ 
      display: 'block', 
      fontWeight: 300, 
      fontSize: 'clamp(20px, 6vw, 32px)', 
      letterSpacing: '0.15em', 
      textTransform: 'uppercase', 
      color: '#969696',
      marginBottom: '1rem'
    }}
  >
    Hello, I'm
  </span>
  <span 
    style={{ 
      display: 'block', 
      fontWeight: 700,
      fontSize: 'clamp(36px, 7vw, 90px)',
      letterSpacing: '-0.02em'
    }}
  >
    Sagar Adhana
  </span>
</h1>

        <p
          ref={subtitleRef}
          className="font-body text-luminary-gray text-base md:text-lg max-w-lg mb-10 leading-relaxed"
        >
          Developer & Designer — Pushing boundaries between interface and experience.
        </p>

        <button
          ref={ctaRef}
          onClick={scrollToWork}
          className="group relative inline-flex items-center px-8 py-4 border border-white rounded-full overflow-hidden transition-colors duration-500 hover:border-luminary-green"
        >
          <span className="relative font-body text-sm text-white uppercase tracking-wider transition-transform duration-500 group-hover:translate-y-full">
            View Work
          </span>
          <span className="absolute inset-0 flex items-center justify-center font-body text-sm uppercase tracking-wider text-luminary-green translate-y-full transition-transform duration-500 group-hover:translate-y-0">
            View Work
          </span>
        </button>
      </div>
    </section>
  )
}