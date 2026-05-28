'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const testimonials = [
  {
    text: 'Very honest and straightforward. They tell you exactly what needs to be done and what can wait. I trust them completely with my vehicle.',
    author: 'Sarah M.',
    rating: 5,
  },
  {
    text: 'Best auto repair service in Brampton. Fair prices and excellent workmanship. Been bringing my cars here for years and never had an issue.',
    author: 'James K.',
    rating: 5,
  },
  {
    text: "Family-owned and truly care about their customers. They went above and beyond to help me out when my car broke down unexpectedly. Can't recommend them enough!",
    author: 'Maria L.',
    rating: 5,
  },
  {
    text: "I've been to many garages over the years and R & W is by far the most reliable. They don't try to sell you things you don't need. That's rare these days.",
    author: 'David R.',
    rating: 5,
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  const goNext = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const goPrev = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  }

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            What Our Customers Say
          </SplitReveal>
          <p className="mt-4 text-lg text-muted-foreground">
            Don&apos;t take our word for it — here&apos;s what Brampton drivers have to say.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative mt-16 mx-auto max-w-3xl">
          <div className="relative min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="absolute w-full"
              >
                <div className="rounded-2xl border border-border bg-card p-8 md:p-12 text-center">
                  <Quote className="size-10 text-primary/30 mx-auto mb-4" />
                  <p className="text-lg md:text-xl text-foreground leading-relaxed italic">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-1">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="size-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="mt-3 font-heading font-semibold text-foreground">
                    — {testimonials[current].author}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={goPrev}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-primary w-6'
                      : 'bg-border hover:bg-muted-foreground'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          {/* Google link */}
          <div className="mt-8 text-center">
            <a
              href="https://www.google.com/search?q=R+%26+W+Auto+Repair+Brampton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
            >
              Read more reviews on Google →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
