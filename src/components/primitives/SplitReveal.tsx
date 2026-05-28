'use client'

import { useEffect, useRef } from 'react'
import SplitType from 'split-type'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SplitRevealProps {
  children: string
  type?: 'chars' | 'words' | 'lines'
  stagger?: number
  className?: string
  delay?: number
}

export function SplitReveal({
  children,
  type = 'words',
  stagger = 0.04,
  className,
  delay = 0,
}: SplitRevealProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const split = new SplitType(ref.current, { types: type })
    const items = type === 'chars' ? split.chars : type === 'words' ? split.words : split.lines
    if (!items) return

    ref.current.style.overflow = 'hidden'

    gsap.from(items, {
      yPercent: 110,
      opacity: 0,
      stagger,
      duration: 0.85,
      delay,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 88%',
        once: true,
      },
    })

    return () => split.revert()
  }, [type, stagger, delay])

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  )
}
