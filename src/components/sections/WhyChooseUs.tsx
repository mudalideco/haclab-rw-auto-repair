'use client'

import { motion } from 'motion/react'
import { Wrench, Star, Clock, HeartHandshake } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const reasons = [
  {
    icon: Wrench,
    title: 'Certified Expertise',
    desc: 'Our technicians use the latest diagnostic equipment to service all makes and models with precision.',
  },
  {
    icon: Star,
    title: 'Honest Pricing',
    desc: 'We explain everything upfront. No surprises. No unnecessary upselling — just fair, transparent rates.',
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    desc: 'Most services completed same-day. We respect your time and keep you informed every step of the way.',
  },
  {
    icon: HeartHandshake,
    title: 'Community Trusted',
    desc: '35+ years serving Brampton families. Our reputation speaks for itself — built one satisfied customer at a time.',
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            Why Brampton Drivers Trust R &amp; W Auto Repair
          </SplitReveal>
          <p className="mt-4 text-lg text-muted-foreground">
            We&apos;ve earned our reputation by putting honesty first.
          </p>
        </div>

        {/* Reasons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                variants={cardVariants}
                className="group rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 mb-5">
                  <Icon className="size-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
