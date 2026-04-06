'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const plans = [
  {
    name: 'Basic',
    price: '$0',
    period: '/month',
    description: 'Get started with core tracking features at no cost.',
    features: [
      'Basic trip logging',
      'Fuel cost tracking',
      'Car health overview',
      'Bluetooth OBD connection',
    ],
    cta: 'Start Free',
    href: '/pricing',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: '/month',
    description: 'Everything you need to maximize earnings and cut costs.',
    features: [
      'Everything in Basic',
      'AI-powered insights & assistant',
      'Driving score & coaching',
      'Expense & profit analytics',
      'Tax-ready IRS reports',
      'Theft & accident alerts',
      'Unlimited trip history',
    ],
    cta: 'Start 14-Day Trial',
    href: '/pricing',
    highlighted: true,
    badge: 'Most Popular',
  },
]

export function PricingPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4">Simple Pricing</Badge>
            <h2 className="text-4xl font-bold tracking-tight text-[#1D1D1F]">
              One device. Choose your plan.
            </h2>
            <p className="mt-4 text-[#6E6E73] leading-relaxed">
              The OBD device is a one-time purchase of{' '}
              <strong className="text-[#1D1D1F]">$79</strong>. Pick the
              subscription plan that fits your needs.
            </p>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {plans.map(
            (
              { name, price, period, description, features, cta, href, highlighted, badge },
              i
            ) => (
              <motion.div
                key={name}
                className={`rounded-3xl p-8 border ${
                  highlighted
                    ? 'bg-primary border-primary/20 shadow-[0_8px_40px_rgba(0,116,255,0.20)]'
                    : 'bg-white border-gray-100 shadow-card'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        highlighted ? 'text-white/70' : 'text-[#6E6E73]'
                      }`}
                    >
                      {name}
                    </p>
                    <div className="flex items-end gap-0.5 mt-1">
                      <span
                        className={`text-4xl font-bold tracking-tight ${
                          highlighted ? 'text-white' : 'text-[#1D1D1F]'
                        }`}
                      >
                        {price}
                      </span>
                      <span
                        className={`text-sm mb-1.5 ${
                          highlighted ? 'text-white/60' : 'text-[#6E6E73]'
                        }`}
                      >
                        {period}
                      </span>
                    </div>
                  </div>
                  {badge && (
                    <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                      {badge}
                    </span>
                  )}
                </div>

                <p
                  className={`text-sm mb-6 leading-relaxed ${
                    highlighted ? 'text-white/70' : 'text-[#6E6E73]'
                  }`}
                >
                  {description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                          highlighted ? 'bg-white/20' : 'bg-primary-50'
                        }`}
                      >
                        <Check
                          size={10}
                          className={highlighted ? 'text-white' : 'text-primary'}
                          strokeWidth={3}
                        />
                      </div>
                      <span
                        className={`text-sm ${
                          highlighted ? 'text-white/90' : 'text-[#6E6E73]'
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={href}
                  variant={highlighted ? 'secondary' : 'primary'}
                  className="w-full"
                >
                  {cta}
                </Button>
              </motion.div>
            )
          )}
        </div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button variant="ghost" href="/pricing" size="sm">
            Compare all plans <ArrowRight size={14} className="ml-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
