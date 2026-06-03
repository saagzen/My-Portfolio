import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    gsap.fromTo(
      header,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    )
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.querySelector(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-6 flex items-center justify-between"
      style={{ backdropFilter: 'blur(8px)', backgroundColor: 'rgba(10,10,10,0.6)' }}
    >
      <div className="font-display text-xl font-medium tracking-[-0.02em] text-white">
        ADHANA PORTFOLIO
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-10">
        {[
          { label: 'Work', id: '#vision' },
          { label: 'Skills', id: '#arsenal' },
          { label: 'Services', id: '#impact' },
          { label: 'Projects', id: '#archive' },
          { label: 'Contact', id: '#crescendo' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="relative font-body text-sm text-luminary-gray hover:text-white transition-colors duration-300 group"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-luminary-green group-hover:w-full transition-all duration-300" />
          </button>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span
          className={`block w-6 h-px bg-white transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`}
        />
        <span
          className={`block w-6 h-px bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}
        />
        <span
          className={`block w-6 h-px bg-white transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`}
        />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-luminary-black border-t border-white/10 py-8 px-6 md:hidden">
          <nav className="flex flex-col gap-6">
            {[
              { label: 'Work', id: '#vision' },
              { label: 'Skills', id: '#arsenal' },
              { label: 'Services', id: '#impact' },
              { label: 'Projects', id: '#archive' },
              { label: 'Contact', id: '#crescendo' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="font-body text-lg text-luminary-gray hover:text-white transition-colors duration-300 text-left"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
