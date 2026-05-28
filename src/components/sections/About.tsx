'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

export function About() {
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on image
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: imageRef.current.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }
    }, imageRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="py-24 md:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 md:order-1">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
              <div ref={imageRef} className="absolute inset-0 scale-110">
                <Image
                  src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=800&auto=format&fit=crop"
                  alt="R & W Auto Repair workshop - family-owned garage in Brampton"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-primary text-primary-foreground rounded-xl p-4 md:p-6 shadow-xl shadow-primary/25">
              <div className="font-heading text-2xl md:text-3xl font-bold">35+</div>
              <div className="text-sm font-medium opacity-90">Years of Trust</div>
            </div>
          </div>

          {/* Text */}
          <div ref={textRef} className="order-1 md:order-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Our Story
            </div>

            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
            >
              Family-Owned. Community Trusted. Since 1990.
            </SplitReveal>

            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                For over three decades, R & W Auto Repair has built a reputation as
                one of Brampton&apos;s most trusted auto repair shops. We&apos;re not a
                chain or a franchise — we&apos;re your neighbors, and we treat every
                car that comes through our doors as if it were our own.
              </p>
              <p>
                From oil changes to complete engine overhauls, our certified
                technicians use state-of-the-art diagnostic equipment to get the job
                done right the first time. No unnecessary repairs. No inflated
                prices. Just honest, reliable service you can count on.
              </p>
            </div>

            {/* Stats callout */}
            <div className="mt-8 flex flex-wrap gap-6 p-4 rounded-xl border border-border bg-card">
              <div>
                <div className="font-heading text-lg font-bold text-primary">35+ Years</div>
                <div className="text-sm text-muted-foreground">Experience</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="font-heading text-lg font-bold text-primary">4.8 Stars</div>
                <div className="text-sm text-muted-foreground">Google Rating</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="font-heading text-lg font-bold text-primary">1,000s</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
            </div>

            <p className="mt-6 font-accent italic text-muted-foreground">
              — The R &amp; W Team
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
