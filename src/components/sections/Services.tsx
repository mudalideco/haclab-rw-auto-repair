'use client'

import { motion } from 'motion/react'
import {
  Wrench,
  Droplets,
  CircleSlash2,
  Search,
  CircleDot,
  MoveHorizontal,
  Snowflake,
  Settings2,
  ClipboardCheck,
  Monitor,
  Phone,
} from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const services = [
  { icon: Wrench, title: 'General Auto Repair', desc: 'Complete mechanical repair and maintenance for all makes and models.' },
  { icon: Droplets, title: 'Oil Changes', desc: 'Regular oil changes to keep your engine running smoothly and efficiently.' },
  { icon: CircleSlash2, title: 'Brake Repair', desc: 'Pad replacement, rotor resurfacing, and complete brake system service.' },
  { icon: Search, title: 'Engine Diagnostics', desc: 'Computerized diagnostic scanning to identify issues quickly and accurately.' },
  { icon: CircleDot, title: 'Tire Services', desc: 'Tire rotation, balancing, and replacement for all vehicle types.' },
  { icon: MoveHorizontal, title: 'Wheel Alignment', desc: 'Precision alignment to extend tire life and improve handling.' },
  { icon: Snowflake, title: 'A/C Service', desc: 'Air conditioning inspection, recharge, and repair to keep you cool.' },
  { icon: Settings2, title: 'Transmission Service', desc: 'Fluid changes, repairs, and complete transmission maintenance.' },
  { icon: ClipboardCheck, title: 'Safety Inspections', desc: 'Comprehensive safety checks to keep your vehicle road-legal.' },
  { icon: Monitor, title: 'Computer Diagnostics', desc: 'Advanced OBD-II diagnostics for check engine lights and performance issues.' },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            Full-Service Auto Repair for Every Make & Model
          </SplitReveal>
          <p className="mt-4 text-lg text-muted-foreground">
            From routine maintenance to major repairs, we&apos;ve got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Need a specific repair?{' '}
            <a
              href="tel:+19054555179"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              <Phone className="size-4" />
              Call us at (905) 455-5179
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
