'use client'

import { motion } from 'framer-motion'
import {
  BarChart2,
  Activity,
  Brain,
  Star,
  Wrench,
  MapPin,
  Shield,
  FileText,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

const features = [
  {
    icon: BarChart2,
    title: 'Expense Tracking',
    description:
      'Automatically log fuel costs, maintenance, tolls, and more. See exactly where your money goes.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Activity,
    title: 'Real-Time Diagnostics',
    description:
      'Live OBD data from your car — engine health, RPM, battery, coolant, and 50+ signals.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Brain,
    title: 'AI Assistant',
    description:
      'Ask your car anything. Get personalized tips to save fuel, cut costs, and extend vehicle life.',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    icon: Star,
    title: 'Driving Score',
    description:
      'Get scored on braking, acceleration, and speed. Improve habits that lower insurance and fuel costs.',
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    icon: Wrench,
    title: 'Maintenance Alerts',
    description:
      'Never miss an oil change or brake service. Smart alerts before problems become expensive repairs.',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    icon: MapPin,
    title: 'GPS & Trip Logs',
    description:
      'Automatic trip detection and route logging. Perfect for mileage reimbursement and tax deductions.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Shield,
    title: 'Theft & Accident Alerts',
    description:
      'Instant notifications if your car moves without you. Crash detection with emergency contact alerts.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: FileText,
    title: 'Tax Reports',
    description:
      'One-tap IRS-ready mileage and expense reports. Save thousands at tax time with zero effort.',
    color: 'bg-teal-50 text-teal-600',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4">Everything You Need</Badge>
            <h2 className="text-4xl font-bold tracking-tight text-[#1D1D1F]">
              Your car. Fully intelligent.
            </h2>
            <p className="mt-4 text-[#6E6E73] text-lg leading-relaxed">
              One device. One app. Every insight you need to drive smarter and
              earn more from every mile.
            </p>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, description, color }, i) => (
            <motion.div
              key={title}
              className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${color}`}
              >
                <Icon size={18} />
              </div>
              <h3 className="font-semibold text-[#1D1D1F] mb-2">{title}</h3>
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
