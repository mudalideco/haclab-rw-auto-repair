'use client'

import { motion } from 'motion/react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const brands = [
  { name: 'Toyota', color: '#E4000F' },
  { name: 'Honda', color: '#E40321' },
  { name: 'Ford', color: '#003478' },
  { name: 'Chevrolet', color: '#C8102E' },
  { name: 'BMW', color: '#0066B1' },
  { name: 'Mercedes-Benz', color: '#242424' },
  { name: 'Hyundai', color: '#002C5F' },
  { name: 'Nissan', color: '#C3002F' },
  { name: 'Volkswagen', color: '#001E50' },
  { name: 'Kia', color: '#BB162B' },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
}

export function BrandsTrusted() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            We Service All Makes &amp; Models
          </SplitReveal>
          <p className="mt-4 text-lg text-muted-foreground">
            From domestic to import, we have the expertise to keep your vehicle running at its best.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.name}
              variants={itemVariants}
              className="group flex items-center justify-center rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="text-center">
                <div
                  className="text-xl md:text-2xl font-heading font-bold"
                  style={{ color: brand.color }}
                >
                  {brand.name === 'Mercedes-Benz' ? 'MERCEDES' : brand.name}
                </div>
                {brand.name === 'Mercedes-Benz' && (
                  <div className="text-xs font-heading font-bold tracking-widest text-muted-foreground">
                    BENZ
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Not sure if we can help?{' '}
            <a
              href="tel:+19054555179"
              className="font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              Give us a call
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
