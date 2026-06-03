import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CYLINDER_TEXT = "CREATING TOMORROW'S DIGITAL LANDSCAPES"

export default function Crescendo() {
  const sectionRef = useRef<HTMLElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)
  const hasInitRef = useRef(false)

  useEffect(() => {
    const section = sectionRef.current
    const wrapper = wrapperRef.current
    if (!section || !wrapper || hasInitRef.current) return
    hasInitRef.current = true

    const ctx = gsap.context(() => {
      // CTA entrance
      gsap.fromTo(
        ctaRef.current,
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 70%' },
        }
      )

      // Footer entrance
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'bottom bottom' },
        }
      )

      // Build the 3D cylinder
      initCylinder(wrapper)
    }, section)

    return () => ctx.revert()
  }, [])

  const initCylinder = (wrapper: HTMLDivElement) => {
    const columns = wrapper.querySelectorAll<HTMLDivElement>('.cylinder__column')
    if (columns.length !== 3) return

    // Clean up previous
    const existingChars = wrapper.querySelectorAll('.char')
    existingChars.forEach((char) => {
      gsap.set(char, { clearProps: 'all' })
    })
    wrapper.querySelectorAll('.cylinder__inner').forEach((el) => el.remove())

    // Split text into characters manually
    const textElements = wrapper.querySelectorAll<HTMLDivElement>('.cylinder__text')
    textElements.forEach((textEl) => {
      const text = textEl.textContent || ''
      textEl.innerHTML = ''
      text.split('').forEach((char) => {
        const span = document.createElement('span')
        span.className = 'char'
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.transformStyle = 'preserve-3d'
        textEl.appendChild(span)
      })
    })

    const fontSize = 5.5
    const padding = 2
    const fullTextHeight = (fontSize + padding) * 2

    columns.forEach((column, colIndex) => {
      const texts = column.querySelectorAll<HTMLDivElement>('.cylinder__text')
      const inners = Array.from(texts).map(() => {
        const inner = document.createElement('div')
        inner.className = 'cylinder__inner'
        inner.style.cssText = `transform-style: preserve-3d; height: ${fullTextHeight}vw;`
        return inner
      })

      texts.forEach((text, index) => {
        text.appendChild(inners[index])
      })

      const chars = column.querySelectorAll<HTMLSpanElement>('.char')
      const totalChars = chars.length / 2
      const angleCalc = colIndex === 1 ? -1 : 1
      const radius = (fullTextHeight / 2) / Math.tan(Math.PI / totalChars)

      chars.forEach((char, index) => {
        const currentIndex = index % totalChars
        const rotationX = angleCalc * currentIndex * (360 / totalChars)
        gsap.set(char, {
          rotationX,
          transformOrigin: `50% 50% ${-radius}vw`,
          force3D: true,
        })
      })
    })

    // Animate columns
    const animateColumn = (
      columnEl: HTMLDivElement,
      direction: number,
      offset: number = 0
    ) => {
      gsap.fromTo(
        columnEl,
        { rotationX: -90 * direction + offset },
        {
          rotationX: 90 * direction + offset,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      )
    }

    animateColumn(columns[0], 1, -8)
    animateColumn(columns[1], -1, -4)
    animateColumn(columns[2], 1)
  }

  return (
    <section
      ref={sectionRef}
      id="crescendo"
      className="relative w-full"
      style={{ backgroundColor: '#0A0A0A', minHeight: '200vh' }}
    >
      {/* Cylinder Wrapper */}
      <div
        ref={wrapperRef}
        className="cylinder__wrapper sticky top-0 w-full overflow-hidden"
        style={{
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          perspective: '100vh',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* CTA Button - centered behind text */}
        <button
          ref={ctaRef}
          className="absolute z-[5] px-12 py-5 rounded-full font-body text-sm uppercase tracking-wider font-medium transition-transform duration-300 hover:scale-105"
          style={{
            backgroundColor: '#00FF94',
            color: '#0A0A0A',
          }}
        >
          Start a Project
        </button>

        {/* Column 1 */}
        <div
          className="cylinder__column"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="cylinder__text"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '5.5vw',
              fontWeight: 500,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {CYLINDER_TEXT}
          </div>
          <div
            className="cylinder__text"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '5.5vw',
              fontWeight: 500,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {CYLINDER_TEXT}
          </div>
        </div>

        {/* Column 2 */}
        <div
          className="cylinder__column"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="cylinder__text"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '5.5vw',
              fontWeight: 500,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {CYLINDER_TEXT}
          </div>
          <div
            className="cylinder__text"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '5.5vw',
              fontWeight: 500,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {CYLINDER_TEXT}
          </div>
        </div>

        {/* Column 3 */}
        <div
          className="cylinder__column"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="cylinder__text"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '5.5vw',
              fontWeight: 500,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {CYLINDER_TEXT}
          </div>
          <div
            className="cylinder__text"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '5.5vw',
              fontWeight: 500,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {CYLINDER_TEXT}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        ref={footerRef}
        className="relative z-10 w-full py-16 px-6 md:px-12"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        <div className="max-w-[1400px] mx-auto">
          <div className="font-display text-[clamp(48px,10vw,160px)] font-medium text-white leading-none tracking-[-0.02em] mb-12 opacity-10">
            LUMINARY
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-t border-white/10 pt-8">
            <div className="flex flex-wrap gap-8">
              {['Twitter', 'GitHub', 'LinkedIn', 'Dribbble'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-body text-sm text-luminary-gray hover:text-luminary-green transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
            <p className="font-body text-sm text-luminary-gray">
              &copy; {new Date().getFullYear()} LUMINARY. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
