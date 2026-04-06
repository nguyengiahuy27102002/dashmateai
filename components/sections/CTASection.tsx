'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function CTASection() {
  return (
    <section className="py-24 bg-[#F5F5F7]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="relative bg-gradient-to-br from-primary to-sky-500 rounded-3xl px-8 py-16 text-center overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Background glow blobs */}
          <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

          <div className="relative">
            <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-4">
              Ready to get started?
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Your smarter car
              <br />
              is one plug away.
            </h2>
            <p className="mt-5 text-white/75 text-lg max-w-xl mx-auto leading-relaxed">
              Join 10,000+ drivers who are saving money, driving smarter, and
              earning more with DashMateAI.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button
                href="/pricing"
                variant="secondary"
                size="lg"
                className="bg-white text-primary hover:bg-primary-50"
              >
                Get Your Device — $79
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button
                href="/features"
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10"
              >
                See All Features
              </Button>
            </div>

            <p className="mt-5 text-white/50 text-xs">
              Free 14-day Pro trial included. No commitment required.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
