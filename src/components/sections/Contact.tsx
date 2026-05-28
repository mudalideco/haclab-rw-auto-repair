'use client'

import { useState, useRef } from 'react'
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from 'lucide-react'
import { motion } from 'motion/react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import emailjs from '@emailjs/browser'
import dynamic from 'next/dynamic'

const MapEmbed = dynamic(
  () => import('@/components/sections/MapEmbed'),
  {
    loading: () => (
      <div className="h-full min-h-[300px] rounded-xl bg-surface flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    ),
    ssr: false,
  }
)

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('sending')

    try {
      await emailjs.sendForm(
        'service_default',
        'template_default',
        formRef.current!,
        { publicKey: 'public_key' }
      )
      setFormState('sent')
      formRef.current?.reset()
    } catch {
      setFormState('error')
      setTimeout(() => setFormState('idle'), 3000)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            Get in Touch
          </SplitReveal>
          <p className="mt-4 text-lg text-muted-foreground">
            Ready to book? Call us, stop by, or send a message.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Info Cards */}
            <div className="space-y-4">
              <a
                href="tel:+19054555179"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-200 group"
              >
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                  <Phone className="size-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <div className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                    (905) 455-5179
                  </div>
                </div>
              </a>

              <a
                href="mailto:randwautorepair@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-200 group"
              >
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                  <Mail className="size-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors break-all">
                    randwautorepair@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="size-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Address</div>
                  <div className="font-heading font-semibold text-foreground">
                    35 Devon Rd, Brampton, ON L6T 5B6
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                  <Clock className="size-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Hours</div>
                  <div className="font-heading font-semibold text-foreground">
                    Mon–Fri: 8:00 AM – 6:00 PM
                  </div>
                  <div className="font-heading text-foreground">
                    Sat: 9:00 AM – 3:00 PM
                  </div>
                  <div className="font-heading text-muted-foreground">Sun: Closed</div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-[250px] rounded-xl overflow-hidden border border-border">
              <MapEmbed />
            </div>

            {/* Phone CTA */}
            <MagneticButton>
              <a
                href="tel:+19054555179"
                className="flex items-center justify-center gap-2 w-full px-6 py-4 text-lg font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/30"
              >
                <Phone className="size-5" />
                Call (905) 455-5179
              </a>
            </MagneticButton>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5"
            >
              <h3 className="font-heading text-xl font-bold text-foreground">
                Send Us a Message
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm"
                    placeholder="(905) 555-0123"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="vehicle" className="block text-sm font-medium text-foreground mb-1.5">
                  Vehicle Info (Year, Make, Model)
                </label>
                <input
                  type="text"
                  id="vehicle"
                  name="vehicle"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm"
                  placeholder="e.g. 2020 Honda Civic"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-foreground mb-1.5">
                  Service Needed
                  <span className="text-muted-foreground font-normal"> (optional)</span>
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm"
                >
                  <option value="">Select a service...</option>
                  <option value="General Repair">General Repair</option>
                  <option value="Oil Change">Oil Change</option>
                  <option value="Brake Repair">Brake Repair</option>
                  <option value="Engine Diagnostics">Engine Diagnostics</option>
                  <option value="Tire Service">Tire Service</option>
                  <option value="Wheel Alignment">Wheel Alignment</option>
                  <option value="A/C Service">A/C Service</option>
                  <option value="Transmission">Transmission Service</option>
                  <option value="Safety Inspection">Safety Inspection</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm resize-none"
                  placeholder="Tell us what you need..."
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'sending'}
                className="flex items-center justify-center gap-2 w-full px-6 py-4 text-base font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formState === 'sending' ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    Sending...
                  </>
                ) : formState === 'sent' ? (
                  <>
                    <Send className="size-5" />
                    Message Sent!
                  </>
                ) : formState === 'error' ? (
                  'Failed to send. Try again?'
                ) : (
                  <>
                    <Send className="size-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
