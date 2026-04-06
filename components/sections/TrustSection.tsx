'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '10,000+', label: 'Active Drivers' },
  { value: '$500', label: 'Avg. Monthly Savings' },
  { value: '50M+', label: 'Miles Tracked' },
  { value: '4.9★', label: 'App Store Rating' },
]

export function TrustSection() {
  return (
    <section className="bg-[#F5F5F7] border-y border-gray-200 py-14">
      <div className="max-w-6xl mx-auto px-6">
        <motion.p
          className="text-center text-xs font-semibold tracking-widest text-[#6E6E73] uppercase mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Trusted by drivers across the country
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              className="text-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <p className="text-3xl font-bold text-[#1D1D1F] tracking-tight">
                {value}
              </p>
              <p className="text-sm text-[#6E6E73] mt-1">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
