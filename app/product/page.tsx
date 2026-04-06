'use client'

import { motion } from 'framer-motion'
import { Wifi, Zap, Shield, Cpu, Battery, Thermometer } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { CTASection } from '@/components/sections/CTASection'

const specs = [
  { icon: Wifi, label: 'Connectivity', value: 'Bluetooth 5.0 + WiFi' },
  { icon: Cpu, label: 'Processor', value: 'ARM Cortex-M4' },
  { icon: Battery, label: 'Power Draw', value: '< 10mA standby' },
  { icon: Thermometer, label: 'Operating Temp', value: '-40°C to +85°C' },
  { icon: Shield, label: 'Compatibility', value: 'All OBD-II vehicles (1996+)' },
  { icon: Zap, label: 'Data Refresh', value: 'Real-time, 1Hz' },
]

const highlights = [
  {
    title: 'Instant Plug-and-Play',
    description:
      'No tools. No mechanic. Just locate the OBD-II port under your dashboard (takes 5 seconds to find), plug in the device, and you\'re live.',
  },
  {
    title: 'Always-On Intelligence',
    description:
      'The device stays awake in ultra-low-power mode, monitoring for theft, battery drain, or emergency events — even when your car is parked.',
  },
  {
    title: 'Encrypted Data Transfer',
    description:
      'Your driving data is encrypted end-to-end. We never sell your data. Your car\'s information is yours alone.',
  },
  {
    title: 'Industrial-Grade Hardware',
    description:
      'Built to survive heat, cold, vibration, and the reality of daily driving. Rated for -40°C to +85°C operating range.',
  },
]

export default function ProductPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Device visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl" />
              <div className="relative bg-gradient-to-br from-[#2C2C2E] to-[#1C1C1E] rounded-3xl w-64 h-48 mx-auto flex items-center justify-center shadow-2xl">
                {/* LED indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(0,116,255,0.8)]" />
                  <span className="text-white/40 text-[8px] font-medium">ACTIVE</span>
                </div>
                {/* Connector */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-20 h-8 bg-[#1C1C1E] rounded-lg border border-white/10 flex items-center justify-center">
                  <div className="flex gap-1">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="w-0.5 h-3 bg-white/20 rounded-full" />
                    ))}
                  </div>
                </div>
                {/* Logo on device */}
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-2">
                    <span className="text-primary font-bold text-lg">D</span>
                  </div>
                  <p className="text-white/60 text-[10px] font-medium tracking-widest uppercase">
                    DashMateAI
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-8 top-4 bg-white rounded-xl shadow-card-hover border border-gray-100 px-4 py-2"
              >
                <p className="text-[9px] text-[#6E6E73]">One-time price</p>
                <p className="text-lg font-bold text-[#1D1D1F]">$79</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-5">The Hardware</Badge>
            <h1 className="text-5xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
              Meet the DashMateAI OBD Device
            </h1>
            <p className="mt-5 text-lg text-[#6E6E73] leading-relaxed">
              A tiny device. A massive upgrade. Plug it into your car's OBD-II
              port and unlock real-time data, AI intelligence, and smart alerts —
              all for a one-time cost of $79.
            </p>
            <div className="mt-8 flex gap-3">
              <Button size="lg" href="/pricing">
                Buy Now — $79
              </Button>
              <Button variant="secondary" size="lg" href="/features">
                See All Features
              </Button>
            </div>
            <p className="mt-4 text-xs text-[#6E6E73]">
              Free shipping · 30-day money-back guarantee · Works with 1996+ vehicles
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] text-center mb-12">
            Technical Specifications
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {specs.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card flex items-center gap-4"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-[#6E6E73] font-medium">{label}</p>
                  <p className="text-sm font-semibold text-[#1D1D1F] mt-0.5">{value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] text-center mb-12">
            Built for the real world
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {highlights.map(({ title, description }, i) => (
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

      <CTASection />
    </>
  )
}
