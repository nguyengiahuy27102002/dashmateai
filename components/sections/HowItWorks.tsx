'use client'

import { motion } from 'framer-motion'
import { Plug, Smartphone, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

const steps = [
  {
    number: '01',
    icon: Plug,
    title: 'Plug Into Your Car',
    description:
      'Locate your OBDII port (under the dashboard) and plug in the DashMateAI device. Takes under 10 seconds — no tools required.',
    color: 'bg-primary-50 text-primary',
  },
  {
    number: '02',
    icon: Smartphone,
    title: 'Connect the App',
    description:
      'Download DashMateAI on iOS or Android. Pair via Bluetooth in seconds. Your dashboard is live instantly.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Track, Save & Earn More',
    description:
      'Real-time diagnostics, expense tracking, driving scores, and AI tips start working immediately. Watch the savings add up.',
    color: 'bg-green-50 text-green-600',
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-[#F5F5F7]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4">Setup in 60 Seconds</Badge>
            <h2 className="text-4xl font-bold tracking-tight text-[#1D1D1F]">
              Up and running in three steps
            </h2>
            <p className="mt-4 text-[#6E6E73] leading-relaxed">
              No mechanic. No complicated setup. Just plug in and go.
            </p>
          </motion.div>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-[calc(16.6%+32px)] right-[calc(16.6%+32px)] h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />

          {steps.map(({ number, icon: Icon, title, description, color }, i) => (
            <motion.div
              key={title}
              className="relative bg-white rounded-2xl p-8 border border-gray-100 shadow-card text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
            >
              {/* Step number */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white border border-gray-200 rounded-full px-3 py-0.5">
                <span className="text-xs font-bold text-[#6E6E73]">
                  {number}
                </span>
              </div>

              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 ${color}`}
              >
                <Icon size={24} />
              </div>

              <h3 className="text-lg font-bold text-[#1D1D1F] mb-3">{title}</h3>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
