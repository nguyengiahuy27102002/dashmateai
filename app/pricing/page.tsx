'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { CTASection } from '@/components/sections/CTASection'

type Period = 'monthly' | 'annual'

const plans = [
  {
    name: 'Basic',
    monthly: 0,
    annual: 0,
    description: 'Core features to get started with smart car tracking.',
    features: [
      { label: 'Basic trip logging', included: true },
      { label: 'Fuel cost tracking', included: true },
      { label: 'Car health overview', included: true },
      { label: 'Bluetooth OBD connection', included: true },
      { label: 'AI-powered insights', included: false },
      { label: 'Driving score & coaching', included: false },
      { label: 'Expense & profit analytics', included: false },
      { label: 'Tax-ready IRS reports', included: false },
      { label: 'Theft & accident alerts', included: false },
    ],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    monthly: 9.99,
    annual: 7.99,
    description: 'The complete toolkit for drivers who want to earn more.',
    features: [
      { label: 'Everything in Basic', included: true },
      { label: 'AI-powered insights', included: true },
      { label: 'Driving score & coaching', included: true },
      { label: 'Expense & profit analytics', included: true },
      { label: 'Tax-ready IRS reports', included: true },
      { label: 'Theft & accident alerts', included: true },
      { label: 'Unlimited trip history', included: true },
      { label: 'Priority support', included: true },
      { label: 'Fleet management', included: false },
    ],
    cta: 'Start 14-Day Trial',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Fleet',
    monthly: 24.99,
    annual: 19.99,
    description: 'For teams and businesses managing multiple vehicles.',
    features: [
      { label: 'Everything in Pro', included: true },
      { label: 'Up to 10 vehicles', included: true },
      { label: 'Team dashboard & reports', included: true },
      { label: 'Driver management', included: true },
      { label: 'Custom alerts & rules', included: true },
      { label: 'API access', included: true },
      { label: 'Dedicated account manager', included: true },
      { label: 'Custom integrations', included: true },
      { label: 'White-label options', included: true },
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

const faqs = [
  {
    q: 'What is the OBD device and how much does it cost?',
    a: 'The DashMateAI OBD device is a small plug-in hardware that reads your car\'s diagnostic data in real-time. It\'s a one-time purchase of $79 and works with any car made after 1996.',
  },
  {
    q: 'Can I use it with multiple cars?',
    a: 'The OBD device is paired to one car at a time. For multiple vehicles, purchase additional devices. The Fleet plan manages up to 10 vehicles from one dashboard.',
  },
  {
    q: 'Is the 14-day trial really free?',
    a: 'Yes. No credit card required to start the trial. You\'ll only be charged when the trial ends if you choose to continue.',
  },
  {
    q: 'What cars are compatible?',
    a: 'Any gas-powered vehicle manufactured after 1996 (OBD-II standard). Most hybrid vehicles are also compatible. Electric-only vehicles have limited support.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, cancel anytime from the app. No long-term contracts, no cancellation fees.',
  },
]

export default function PricingPage() {
  const [period, setPeriod] = useState<Period>('monthly')

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-5">Pricing</Badge>
            <h1 className="text-5xl font-bold tracking-tight text-[#1D1D1F]">
              Simple, transparent pricing
            </h1>
            <p className="mt-5 text-lg text-[#6E6E73] leading-relaxed">
              Start free. Upgrade when you're ready. Cancel anytime.
            </p>

            {/* Toggle */}
            <div className="mt-8 inline-flex items-center bg-[#F5F5F7] rounded-full p-1">
              {(['monthly', 'annual'] as Period[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    period === p
                      ? 'bg-white text-[#1D1D1F] shadow-sm'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {p === 'monthly' ? 'Monthly' : 'Annual'}
                  {p === 'annual' && (
                    <span className="ml-1.5 bg-green-100 text-green-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      Save 20%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Device callout */}
      <section className="pb-6 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-primary-50 border border-primary/10 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-3xl mx-auto">
            <div>
              <p className="text-sm font-semibold text-[#1D1D1F]">
                OBD Device — One-Time Purchase
              </p>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Required to use DashMateAI. Works with any 1996+ vehicle.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-2xl font-bold text-[#1D1D1F]">$79</p>
              <Button size="sm" href="#">
                Add to Cart
                <ArrowRight size={14} className="ml-1.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {plans.map(
              ({ name, monthly, annual, description, features, cta, highlighted, badge }, i) => {
                const price = period === 'annual' ? annual : monthly
                return (
                  <motion.div
                    key={name}
                    className={`rounded-3xl p-8 border ${
                      highlighted
                        ? 'bg-primary border-primary/0 shadow-[0_8px_40px_rgba(0,116,255,0.20)] relative'
                        : 'bg-white border-gray-100 shadow-card'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    {badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="bg-white text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm border border-primary/10">
                          {badge}
                        </span>
                      </div>
                    )}

                    <p
                      className={`text-sm font-semibold mb-1 ${
                        highlighted ? 'text-white/70' : 'text-[#6E6E73]'
                      }`}
                    >
                      {name}
                    </p>
                    <div className="flex items-end gap-1 mb-3">
                      <span
                        className={`text-4xl font-bold tracking-tight ${
                          highlighted ? 'text-white' : 'text-[#1D1D1F]'
                        }`}
                      >
                        {price === 0 ? 'Free' : `$${price.toFixed(2)}`}
                      </span>
                      {price > 0 && (
                        <span
                          className={`text-sm mb-1.5 ${
                            highlighted ? 'text-white/60' : 'text-[#6E6E73]'
                          }`}
                        >
                          /mo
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

                    <Button
                      href="#"
                      variant={highlighted ? 'secondary' : 'primary'}
                      className={`w-full mb-7 ${
                        !highlighted
                          ? ''
                          : 'bg-white text-primary hover:bg-primary-50'
                      }`}
                    >
                      {cta}
                    </Button>

                    <ul className="space-y-2.5">
                      {features.map(({ label, included }) => (
                        <li key={label} className="flex items-center gap-2.5">
                          {included ? (
                            <Check
                              size={14}
                              className={
                                highlighted ? 'text-white' : 'text-primary'
                              }
                              strokeWidth={2.5}
                            />
                          ) : (
                            <X
                              size={14}
                              className={
                                highlighted ? 'text-white/30' : 'text-gray-300'
                              }
                              strokeWidth={2.5}
                            />
                          )}
                          <span
                            className={`text-sm ${
                              included
                                ? highlighted
                                  ? 'text-white/90'
                                  : 'text-[#6E6E73]'
                                : highlighted
                                  ? 'text-white/30'
                                  : 'text-gray-300'
                            }`}
                          >
                            {label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              }
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-5">
            {faqs.map(({ q, a }, i) => (
              <motion.div
                key={q}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <h3 className="font-semibold text-[#1D1D1F] mb-2">{q}</h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">{a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
