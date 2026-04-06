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
import { Button } from '@/components/ui/Button'
import { CTASection } from '@/components/sections/CTASection'

const features = [
  {
    icon: BarChart2,
    badge: 'Finance',
    badgeVariant: 'blue' as const,
    title: 'Expense Tracking',
    description:
      'Know exactly where every dollar goes. DashMateAI automatically categorizes fuel purchases, tolls, parking, and maintenance costs tied to each trip. See your daily, weekly, and monthly expense breakdown at a glance — no manual entry ever.',
    useCases: [
      'Auto-log fuel fill-ups from OBD fuel level data',
      'Categorize trip expenses by type and date',
      'Set spending alerts when costs exceed your budget',
      'Export full expense reports as CSV or PDF',
    ],
    color: 'bg-blue-50 text-blue-600',
    reverse: false,
  },
  {
    icon: Activity,
    badge: 'Diagnostics',
    badgeVariant: 'gray' as const,
    title: 'Real-Time Car Diagnostics',
    description:
      'Your OBD port speaks — DashMateAI listens. Read 50+ live signals directly from your car\'s ECU: engine temperature, battery voltage, RPM, fuel efficiency, oxygen sensors, and more. Catch problems before they become expensive surprises.',
    useCases: [
      'Decode check engine lights instantly',
      'Monitor engine temperature and battery health',
      'Track live fuel efficiency MPG per trip',
      'View OBD fault codes with plain-English explanations',
    ],
    color: 'bg-purple-50 text-purple-600',
    reverse: true,
  },
  {
    icon: Brain,
    badge: 'AI',
    badgeVariant: 'blue' as const,
    title: 'AI Driving Assistant',
    description:
      'Your personal car intelligence. Ask anything — "What\'s causing that noise?", "How much did I spend on fuel this month?", "How can I improve my fuel economy?" The AI learns your driving patterns and proactively surfaces the insights that save you the most money.',
    useCases: [
      'Natural language car Q&A powered by Claude AI',
      'Personalized weekly driving insight summaries',
      'Proactive cost-saving recommendations',
      'Route efficiency tips based on your driving data',
    ],
    color: 'bg-pink-50 text-pink-600',
    reverse: false,
  },
  {
    icon: Star,
    badge: 'Scoring',
    badgeVariant: 'orange' as const,
    title: 'Driving Score',
    description:
      'Your driving habits have a direct impact on fuel costs, vehicle wear, and even insurance premiums. DashMateAI scores every trip on braking intensity, acceleration smoothness, and speed consistency — then shows you exactly how to improve.',
    useCases: [
      'Per-trip and cumulative driving scores',
      'Detailed breakdown: braking, acceleration, speed',
      'Weekly score trends and improvement tracking',
      'Lower your insurance premium with score evidence',
    ],
    color: 'bg-yellow-50 text-yellow-600',
    reverse: true,
  },
  {
    icon: Wrench,
    badge: 'Maintenance',
    badgeVariant: 'gray' as const,
    title: 'Smart Maintenance Alerts',
    description:
      'The average driver overspends $900/year on repairs that could have been prevented. DashMateAI tracks your mileage, driving patterns, and OBD data to predict when maintenance is due — and alerts you before a small issue becomes a $2,000 repair.',
    useCases: [
      'Oil change, filter, and brake pad reminders',
      'Smart alerts triggered by real OBD data, not just mileage',
      'Full maintenance history log',
      'Estimated cost of upcoming service items',
    ],
    color: 'bg-orange-50 text-orange-600',
    reverse: false,
  },
  {
    icon: Shield,
    badge: 'Safety',
    badgeVariant: 'blue' as const,
    title: 'Theft & Accident Alerts',
    description:
      'True peace of mind, not a sticker. If your car moves without you, you\'ll know in seconds. If your car is in a collision, DashMateAI detects the impact and can notify your emergency contacts automatically.',
    useCases: [
      'Geofence alerts when car leaves a defined area',
      'Movement detected while car should be parked',
      'Collision detection via accelerometer data',
      'Emergency contact notification in 60 seconds',
    ],
    color: 'bg-red-50 text-red-600',
    reverse: true,
  },
]

export default function FeaturesPage() {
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
            <Badge className="mb-5">Features</Badge>
            <h1 className="text-5xl font-bold tracking-tight text-[#1D1D1F]">
              Every feature your car
              <br />
              has been missing
            </h1>
            <p className="mt-5 text-lg text-[#6E6E73] leading-relaxed">
              DashMateAI brings professional-grade vehicle intelligence to every
              driver. Here's a full breakdown of what's inside.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature deep dives */}
      <section className="pb-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 space-y-28">
          {features.map(
            (
              { icon: Icon, badge, badgeVariant, title, description, useCases, color, reverse },
              i
            ) => (
              <motion.div
                key={title}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  reverse ? 'md:[&>*:first-child]:order-last' : ''
                }`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                {/* Visual */}
                <div
                  className={`rounded-3xl p-10 flex items-center justify-center min-h-64 ${color.split(' ')[0]}`}
                >
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center ${color}`}>
                    <Icon size={36} />
                  </div>
                </div>

                {/* Copy */}
                <div>
                  <Badge variant={badgeVariant} className="mb-4">
                    {badge}
                  </Badge>
                  <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] mb-4">
                    {title}
                  </h2>
                  <p className="text-[#6E6E73] leading-relaxed mb-6">
                    {description}
                  </p>
                  <ul className="space-y-2.5">
                    {useCases.map((uc) => (
                      <li
                        key={uc}
                        className="flex items-start gap-2.5 text-sm text-[#6E6E73]"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                        {uc}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* GPS + Tax preview row */}
      <section className="py-16 bg-[#F5F5F7]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-5">
          {[
            {
              icon: MapPin,
              title: 'GPS & Trip Logs',
              body: 'Every trip is automatically detected, mapped, and logged. Perfect for IRS mileage deductions or employer reimbursement.',
              color: 'bg-green-50 text-green-600',
            },
            {
              icon: FileText,
              title: 'Tax Reports',
              body: 'Generate IRS-compliant mileage and expense reports in one tap. Stop leaving money on the table at tax time.',
              color: 'bg-teal-50 text-teal-600',
            },
          ].map(({ icon: Icon, title, body, color }) => (
            <motion.div
              key={title}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${color}`}
              >
                <Icon size={22} />
              </div>
              <h3 className="text-xl font-bold text-[#1D1D1F] mb-2">{title}</h3>
              <p className="text-[#6E6E73] leading-relaxed text-sm">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  )
}
