import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface IntroProps {
  onComplete: () => void
}

export default function Intro({ onComplete }: IntroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sanskritRef = useRef<HTMLDivElement>(null)
  const meaningRef = useRef<HTMLDivElement>(null)
  const clickRef = useRef<HTMLDivElement>(null)
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })

    // Sanskrit text fade in with blur
    tl.fromTo(
      sanskritRef.current,
      { opacity: 0, y: 30, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power3.out' }
    )
    // Meaning fade in
    .fromTo(
      meaningRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
      '-=0.8'
    )
    // Click hint fade in
    .fromTo(
      clickRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.4'
    )

    // Pulse animation for click hint
    gsap.to(clickRef.current, {
      opacity: 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    })

    return () => {
      tl.kill()
    }
  }, [])

  const handleClick = () => {
    if (clicked) return
    setClicked(true)

    // Exit animation
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.1,
      filter: 'blur(20px)',
      duration: 0.8,
      ease: 'power3.inOut',
      onComplete: onComplete
    })
  }

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer"
      style={{ backgroundColor: '#000000' }}
    >
      {/* Decorative top line */}
      <div 
        className="absolute top-0 left-0 right-0 h-px"
        style={{ 
          background: 'linear-gradient(90deg, transparent, #00FF94, transparent)',
          opacity: 0.3
        }}
      />

      {/* Main content */}
      <div className="text-center px-6 max-w-4xl">
        {/* Sanskrit Shloka */}
        <div ref={sanskritRef} className="mb-8">
          <p 
            className="font-display leading-[1.4] mb-4"
            style={{ 
              fontSize: 'clamp(24px, 5vw, 48px)',
              color: '#FFFFFF',
              letterSpacing: '0.05em'
            }}
          >
            कर्मण्येवाधिकारस्ते
          </p>
          <p 
            className="font-display leading-[1.4] mb-4"
            style={{ 
              fontSize: 'clamp(24px, 5vw, 48px)',
              color: '#FFFFFF',
              letterSpacing: '0.05em'
            }}
          >
            मा फलेषु कदाचन
          </p>
          <p 
            className="font-display leading-[1.4]"
            style={{ 
              fontSize: 'clamp(24px, 5vw, 48px)',
              color: '#00FF94',
              letterSpacing: '0.05em'
            }}
          >
            मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि
          </p>
        </div>

        {/* Divider */}
        <div 
          className="w-24 h-px mx-auto mb-8"
          style={{ backgroundColor: '#333' }}
        />

        {/* Meaning in English */}
        <div ref={meaningRef}>
          <p 
            className="font-body leading-relaxed mb-2"
            style={{ 
              fontSize: 'clamp(14px, 2vw, 18px)',
              color: '#969696',
              fontStyle: 'italic'
            }}
          >
            "You have a right to perform your prescribed duty,
          </p>
          <p 
            className="font-body leading-relaxed mb-2"
            style={{ 
              fontSize: 'clamp(14px, 2vw, 18px)',
              color: '#969696',
              fontStyle: 'italic'
            }}
          >
            but you are not entitled to the fruits of action.
          </p>
          <p 
            className="font-body leading-relaxed"
            style={{ 
              fontSize: 'clamp(14px, 2vw, 18px)',
              color: '#969696',
              fontStyle: 'italic'
            }}
          >
            Never consider yourself the cause of the results of your activities,
            and never be attached to not doing your duty."
          </p>
        </div>

        {/* Chapter reference */}
        <p 
          className="font-body mt-8 uppercase tracking-widest"
          style={{ 
            fontSize: '12px',
            color: '#444'
          }}
        >
          — Bhagavad Gita, Chapter 2, Verse 47
        </p>
      </div>

      {/* Click hint */}
      <div 
        ref={clickRef}
        className="absolute bottom-12 left-0 right-0 text-center"
      >
        <p 
          className="font-body uppercase tracking-[0.3em]"
          style={{ 
            fontSize: '11px',
            color: '#00FF94'
          }}
        >
          Click anywhere to enter
        </p>
        <div 
          className="w-px h-8 mx-auto mt-4"
          style={{ 
            background: 'linear-gradient(to bottom, #00FF94, transparent)'
          }}
        />
      </div>

      {/* Decorative bottom line */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ 
          background: 'linear-gradient(90deg, transparent, #00FF94, transparent)',
          opacity: 0.3
        }}
      />
    </div>
  )
}