'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ParallaxLayerProps {
  children: React.ReactNode
  depth?: number
  className?: string
}

export function ParallaxLayer({ children, depth = 0.3, className }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const parent = ref.current.parentElement
    if (!parent) return

    gsap.to(ref.current, {
      yPercent: -100 * depth,
      ease: 'none',
      scrollTrigger: {
        trigger: parent,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [depth])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
