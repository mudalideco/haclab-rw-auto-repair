'use client'

import { useRef } from 'react'
import { CounterUp } from '@/components/primitives/CounterUp'

const stats = [
  { end: 35, suffix: '+', label: 'Years Serving Brampton' },
  { end: 71, suffix: '+', label: 'Google Reviews — 4.8★' },
  { end: 10, suffix: '+', label: 'Makes & Models Serviced' },
  { end: 100, suffix: '%', label: 'Family-Owned & Operated' },
]

export function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <section className="relative z-10 -mt-16 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 rounded-2xl border border-border bg-surface p-8 md:p-12 shadow-xl shadow-black/20"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
                <CounterUp end={stat.end} suffix={stat.suffix} duration={2} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
