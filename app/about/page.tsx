'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { CTASection } from '@/components/sections/CTASection'

const values = [
  {
    title: 'Driver-First',
    description:
      'Every feature we build starts with one question: does this genuinely help drivers earn more or stress less? We build for impact, not checkboxes.',
  },
  {
    title: 'Radical Transparency',
    description:
      'Your data is yours. We never sell it, share it without consent, or use it against you. Clear pricing, clear policies, no surprises.',
  },
  {
    title: 'Obsessive Simplicity',
    description:
      'Car data is complex. We make it feel effortless. If something requires a manual, we redesign it until it doesn\'t.',
  },
  {
    title: 'Built for the Long Term',
    description:
      'We\'re building a company that will still be here when your car needs a new OBDII device in 5 years. No growth-at-all-costs shortcuts.',
  },
]

const team = [
  {
    name: 'Alex Chen',
    role: 'Co-Founder & CEO',
    background: 'Former Uber driver turned software engineer. 8 years in automotive IoT.',
    initials: 'AC',
    color: 'bg-blue-500',
  },
  {
    name: 'Sarah Martinez',
    role: 'Co-Founder & CTO',
    background: 'Ex-Tesla embedded systems engineer. Led OBD platform development.',
    initials: 'SM',
    color: 'bg-purple-500',
  },
  {
    name: 'James Williams',
    role: 'Head of Product',
    background: 'Previously led product at a fleet management startup acquired by Verizon.',
    initials: 'JW',
    color: 'bg-green-500',
  },
  {
    name: 'Priya Patel',
    role: 'Head of AI',
    background: 'ML researcher with a focus on time-series vehicle data and edge inference.',
    initials: 'PP',
    color: 'bg-pink-500',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-5">Our Story</Badge>
            <h1 className="text-5xl font-bold tracking-tight text-[#1D1D1F]">
              Built by drivers,
              <br />
              for drivers
            </h1>
            <p className="mt-6 text-lg text-[#6E6E73] leading-relaxed">
              DashMateAI started in 2023 when our co-founder Alex, driving for
              Uber to fund his startup, realized he had no idea if he was
              actually making money after expenses. Spreadsheets, guesses, and a
              $1,200 repair bill he never saw coming led to one conclusion: there
              had to be a better way.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-sky-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">
              Our Mission
            </p>
            <blockquote className="text-3xl md:text-4xl font-bold text-[#1D1D1F] leading-tight tracking-tight">
              "To give every driver — from the weekend commuter to the full-time
              gig worker — the same intelligent tools that used to be reserved
              for professional fleet operators."
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] text-center mb-12">
            What we stand for
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {values.map(({ title, description }, i) => (
              <motion.div
                key={title}
                className="bg-[#F5F5F7] rounded-2xl p-7 border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <h3 className="font-bold text-[#1D1D1F] mb-2">{title}</h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] text-center mb-12">
            The team
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {team.map(({ name, role, background, initials, color }, i) => (
              <motion.div
                key={name}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div
                  className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg`}
                >
                  {initials}
                </div>
                <h3 className="font-bold text-[#1D1D1F]">{name}</h3>
                <p className="text-xs text-primary font-semibold mt-0.5">{role}</p>
                <p className="text-xs text-[#6E6E73] mt-3 leading-relaxed">
                  {background}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
