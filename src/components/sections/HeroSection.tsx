'use client'

import { useEffect, useRef } from 'react'
import { Phone, ArrowRight, Star } from 'lucide-react'
import gsap from 'gsap'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { SplitReveal } from '@/components/primitives/SplitReveal'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctasRef = useRef<HTMLDivElement>(null)
  const trustRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtitle fade-up
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          delay: 0.4,
          ease: 'power3.out',
        })
      }

      // CTAs stagger
      if (ctasRef.current) {
        gsap.from(ctasRef.current.children, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.15,
          delay: 0.8,
          ease: 'power3.out',
        })
      }

      // Trust strip
      if (trustRef.current) {
        gsap.from(trustRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          delay: 1.2,
          ease: 'power3.out',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop')",
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <HeroBadge />

          {/* Headline */}
          <h1 className="mt-6 font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight">
            <SplitReveal
              as="span"
              type="words"
              stagger={0.03}
              className="text-foreground"
            >
              Your Trusted Auto Repair in Brampton Since 1990
            </SplitReveal>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="mt-6 max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed"
          >
            Family-owned and operated. We service all makes and models with
            honest pricing, quality workmanship, and decades of experience you
            can count on.
          </p>

          {/* CTAs */}
          <div ref={ctasRef} className="mt-10 flex flex-col sm:flex-row gap-4">
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
              >
                Book an Appointment
                <ArrowRight className="size-5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="tel:+19054555179"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-foreground border-2 border-border rounded-full hover:border-primary hover:text-primary transition-all duration-300"
              >
                <Phone className="size-5" />
                (905) 455-5179
              </a>
            </MagneticButton>
          </div>

          {/* Trust Strip */}
          <div
            ref={trustRef}
            className="mt-12 flex flex-wrap items-center gap-6 md:gap-10"
          >
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                4.8 — 71 Google Reviews
              </span>
            </div>
            <div className="h-4 w-px bg-border" />
            <span className="text-sm font-medium text-muted-foreground">
              35+ Years Serving Brampton
            </span>
            <div className="h-4 w-px bg-border hidden md:block" />
            <span className="text-sm font-medium text-muted-foreground">
              All Makes & Models
            </span>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}

function HeroBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
      </span>
      Family-Owned & Operated Since 1990
    </div>
  )
}
