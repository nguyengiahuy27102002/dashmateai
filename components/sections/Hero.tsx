'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Star, Zap, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Dot grid background */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Radial blue glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-16 w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left — copy */}
        <div>
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
            <Badge>
              <Zap size={10} className="fill-primary text-primary" />
              AI-Powered Car Intelligence
            </Badge>
          </motion.div>

          <motion.h1
            className="mt-6 text-5xl lg:text-6xl font-bold tracking-tight text-[#1D1D1F] leading-[1.05]"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Drive Smarter.{' '}
            <span className="text-gradient">Earn More.</span>
            <br />
            Stress Less.
          </motion.h1>

          <motion.p
            className="mt-6 text-lg text-[#6E6E73] leading-relaxed max-w-lg"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            DashMateAI transforms your car into a smart money machine. Plug in
            our OBDII device, connect the app, and unlock real-time diagnostics,
            AI insights, expense tracking, and more — all in one place.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button size="lg" href="/pricing">
              Get Your Device
              <ArrowRight size={16} className="ml-2" />
            </Button>
            <Button variant="secondary" size="lg" href="/features">
              See How It Works
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            className="mt-10 flex items-center gap-4"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex -space-x-2">
              {['#3B82F6', '#10B981', '#F59E0B', '#EF4444'].map(
                (color, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {['U', 'L', 'D', 'K'][i]}
                  </div>
                )
              )}
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Trusted by{' '}
                <strong className="text-[#1D1D1F]">10,000+</strong> drivers
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right — product mockup */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative flex justify-center items-center"
        >
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  )
}

function PhoneMockup() {
  return (
    <div className="relative w-full max-w-xs mx-auto">
      {/* Glow behind phone */}
      <div className="absolute inset-10 bg-primary/15 rounded-full blur-3xl" />

      {/* Phone */}
      <div className="relative bg-[#1C1C1E] rounded-[2.8rem] p-[10px] shadow-2xl mx-auto w-56">
        <div className="bg-[#0A0A14] rounded-[2.2rem] overflow-hidden min-h-[420px]">
          {/* Status bar */}
          <div className="flex justify-between items-center px-5 pt-4 pb-2">
            <span className="text-white/40 text-[9px] font-medium">9:41</span>
            <div className="w-14 h-3.5 bg-[#1C1C1E] rounded-full" />
            <div className="flex gap-1 items-center">
              <div className="w-3 h-2 rounded-sm bg-white/30" />
            </div>
          </div>

          <div className="px-4 pb-7 mt-1">
            <p className="text-white/40 text-[9px]">Good morning, Alex 👋</p>
            <p className="text-white font-bold text-sm mt-0.5">Dashboard</p>

            {/* Earnings card */}
            <div className="mt-4 bg-gradient-to-br from-primary/30 to-sky-500/20 rounded-2xl p-4">
              <p className="text-primary/80 text-[9px] font-semibold uppercase tracking-wide">
                Today's Earnings
              </p>
              <p className="text-white font-bold text-3xl mt-1 tracking-tight">
                $142.50
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <p className="text-green-400 text-[9px] font-medium">
                  +12% vs yesterday
                </p>
              </div>
            </div>

            {/* Mini stat grid */}
            <div className="grid grid-cols-2 gap-2 mt-3">
              {[
                { label: 'Miles', value: '87.2', unit: 'mi' },
                { label: 'Fuel', value: '2.8', unit: 'gal' },
                { label: 'Drive Score', value: '94', unit: '/100' },
                { label: 'Trips', value: '11', unit: 'today' },
              ].map(({ label, value, unit }) => (
                <div key={label} className="bg-white/5 rounded-xl p-2.5">
                  <p className="text-white/40 text-[7px] uppercase tracking-wide">
                    {label}
                  </p>
                  <p className="text-white font-bold text-sm leading-tight">
                    {value}
                    <span className="text-white/30 text-[7px] font-normal ml-0.5">
                      {unit}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* Health bar */}
            <div className="mt-3 bg-white/5 rounded-xl p-3">
              <div className="flex justify-between items-center mb-2">
                <p className="text-white/50 text-[8px] font-medium">
                  Car Health
                </p>
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[92%] bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" />
              </div>
              <p className="text-white/30 text-[7px] mt-1.5">
                92% — No issues detected
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating OBD device chip */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-6 top-10 bg-white rounded-2xl shadow-card-hover p-3.5 border border-gray-100"
      >
        <div className="w-14 h-9 bg-gradient-to-br from-[#2C2C2E] to-[#1C1C1E] rounded-xl flex items-center justify-center relative shadow-inner">
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-6 h-1.5 bg-[#0A0A14] rounded-sm" />
          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_rgba(0,116,255,0.8)] animate-pulse" />
        </div>
        <p className="text-[8px] text-[#6E6E73] mt-2 text-center font-semibold">
          OBD Device
        </p>
      </motion.div>

      {/* Floating alert card */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -left-8 bottom-20 bg-white rounded-2xl shadow-card-hover p-3 border border-gray-100 w-44"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <Shield size={14} className="text-green-600" />
          </div>
          <div>
            <p className="text-[9px] font-bold text-[#1D1D1F]">
              All Systems OK
            </p>
            <p className="text-[8px] text-[#6E6E73]">No alerts detected</p>
          </div>
        </div>
      </motion.div>

      {/* Floating profit badge */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -left-4 top-16 bg-white rounded-2xl shadow-card-hover px-3.5 py-2.5 border border-gray-100"
      >
        <p className="text-[8px] text-[#6E6E73] font-medium">Saved this month</p>
        <p className="text-sm font-bold text-green-600">+$387.20</p>
      </motion.div>
    </div>
  )
}
