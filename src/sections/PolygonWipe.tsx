import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function PolygonWipe() {
  const wrapRef = useRef<HTMLDivElement>(null)


  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const coverLines = gsap.utils.toArray<HTMLDivElement>('.ani-cover-line')
    if (coverLines.length === 0) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: 'bottom top',
        end: 'bottom+=50% top',
        scrub: 1.5,
        pin: false,
      },
    })

    tl.to(coverLines, {
      ease: 'power1.inOut',
      width: '0vw',
      marginLeft: '50vw',
      stagger: { amount: 0.3, from: 'end' },
    }, 0)

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative w-full h-[50vh] overflow-hidden">
      <div className="ani-cover-line absolute inset-0 bg-luminary-green" />
      <div className="ani-cover-line absolute inset-0 bg-luminary-green" />
      <div className="ani-cover-line absolute inset-0 bg-luminary-green" />
    </div>
  )
}