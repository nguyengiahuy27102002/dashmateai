'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

const gigBenefits = [
  'Track earnings vs. real expenses per trip',
  'Know your true profit per mile',
  'IRS-ready mileage & expense reports at tax time',
  'Monitor vehicle health before it costs you rides',
  'Maximize income with AI routing suggestions',
  'Compare earnings across Uber, Lyft, DoorDash',
]

const everydayBenefits = [
  'Cut fuel costs with smarter driving habits',
  'Prevent expensive repairs with early alerts',
  'Know your car health without visiting a mechanic',
  'Get notified of theft or unauthorized movement',
  'Track maintenance history in one place',
  'Improve your driving score and lower insurance',
]

function BenefitList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 mt-6">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Check size={11} className="text-primary" strokeWidth={3} />
          </div>
          <span className="text-sm text-[#6E6E73] leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function BenefitsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4">Built for Every Driver</Badge>
            <h2 className="text-4xl font-bold tracking-tight text-[#1D1D1F]">
              Real results for real drivers
            </h2>
            <p className="mt-4 text-[#6E6E73] leading-relaxed">
              Whether you drive for income or just want to protect your vehicle,
              DashMateAI pays for itself fast.
            </p>
          </motion.div>
        </div>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Gig drivers */}
          <motion.div
            className="bg-gradient-to-br from-primary-50 to-sky-50 rounded-3xl p-8 border border-primary/10"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
              🚗 For Gig Drivers (Uber / Lyft / DoorDash)
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#1D1D1F]">
              Turn driving into a business
            </h3>
            <p className="mt-2 text-sm text-[#6E6E73]">
              Stop guessing. Know your real profit. Maximize every shift.
            </p>
            <BenefitList items={gigBenefits} />

            <div className="mt-8 bg-white rounded-2xl p-4 border border-primary/10 shadow-sm">
              <p className="text-xs text-[#6E6E73]">Average driver saves</p>
              <p className="text-2xl font-bold text-[#1D1D1F] mt-0.5">
                $500<span className="text-sm font-normal text-[#6E6E73]">/month</span>
              </p>
              <p className="text-xs text-primary mt-1">
                In fuel + maintenance + tax deductions
              </p>
            </div>
          </motion.div>

          {/* Everyday drivers */}
          <motion.div
            className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-3xl p-8 border border-gray-100"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-gray-200 text-[#6E6E73] text-xs font-semibold px-3 py-1 rounded-full">
              🏠 For Everyday Car Owners
            </div>
            <h3 className="mt-4 text-xl font-bold text-[#1D1D1F]">
              Peace of mind on every road
            </h3>
            <p className="mt-2 text-sm text-[#6E6E73]">
              Protect your car. Reduce costs. Drive with confidence.
            </p>
            <BenefitList items={everydayBenefits} />

            <div className="mt-8 bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
              <p className="text-xs text-[#6E6E73]">Avg. repair cost avoided</p>
              <p className="text-2xl font-bold text-[#1D1D1F] mt-0.5">
                $1,200<span className="text-sm font-normal text-[#6E6E73]">/year</span>
              </p>
              <p className="text-xs text-green-600 mt-1">
                By catching issues before they escalate
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
