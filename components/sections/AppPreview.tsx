'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

const highlights = [
  'Clean, distraction-free dashboard',
  'Live car data updated every second',
  'Trip history with cost breakdown',
  'AI chat to ask your car anything',
  'Works offline — syncs when connected',
]

export function AppPreview() {
  return (
    <section className="py-24 bg-[#F5F5F7]">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="bg-[#0A0A14] rounded-3xl p-5 shadow-2xl max-w-sm mx-auto">
            {/* Top bar */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-white/40 text-[9px]">Today</p>
                <p className="text-white font-bold text-sm">April 6, 2026</p>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="text-green-400 text-[9px] font-medium">
                  Connected
                </p>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl h-32 relative overflow-hidden mb-4">
              <div className="absolute inset-0 opacity-30">
                {/* Grid lines simulating map */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-full h-px bg-blue-400/20"
                    style={{ top: `${i * 20}%` }}
                  />
                ))}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute h-full w-px bg-blue-400/20"
                    style={{ left: `${i * 20}%` }}
                  />
                ))}
              </div>
              {/* Route line */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 200 100"
                fill="none"
              >
                <path
                  d="M20 80 Q60 40 100 50 T180 20"
                  stroke="#0074FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="180" cy="20" r="4" fill="#0074FF" />
                <circle cx="20" cy="80" r="4" fill="#34C759" />
              </svg>
              <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-sm rounded-lg px-2.5 py-1.5">
                <p className="text-white text-[9px] font-semibold">
                  87.2 miles today
                </p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { label: 'Earnings', value: '$142', color: 'text-green-400' },
                { label: 'Fuel Cost', value: '$18', color: 'text-orange-400' },
                { label: 'Profit', value: '$124', color: 'text-primary' },
              ].map(({ label, value, color }) => (
                <div
                  key={label}
                  className="bg-white/5 rounded-xl p-2.5 text-center"
                >
                  <p className="text-white/40 text-[7px] uppercase tracking-wide">
                    {label}
                  </p>
                  <p className={`font-bold text-sm mt-0.5 ${color}`}>{value}</p>
                </div>
              ))}
            </div>

            {/* Alert items */}
            <div className="space-y-2">
              {[
                {
                  dot: 'bg-green-400',
                  text: 'Engine running perfectly',
                  time: 'Now',
                },
                {
                  dot: 'bg-yellow-400',
                  text: 'Oil change in ~800 miles',
                  time: '—',
                },
                {
                  dot: 'bg-primary',
                  text: 'AI tip: Ease braking on highway',
                  time: '—',
                },
              ].map(({ dot, text, time }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 bg-white/5 rounded-xl px-3 py-2.5"
                >
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
                  <p className="text-white/70 text-[9px] flex-1">{text}</p>
                  <p className="text-white/30 text-[8px]">{time}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right — copy */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-5">The App</Badge>
          <h2 className="text-4xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
            Everything about your car,{' '}
            <span className="text-gradient">in your pocket</span>
          </h2>
          <p className="mt-5 text-[#6E6E73] leading-relaxed">
            The DashMateAI app is beautifully designed and ruthlessly functional.
            No bloat — just the data that matters, when it matters most.
          </p>

          <ul className="mt-7 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-primary" strokeWidth={3} />
                </div>
                <span className="text-sm text-[#6E6E73]">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-3">
            <div className="flex items-center gap-2 bg-[#1D1D1F] text-white rounded-xl px-4 py-2.5 cursor-pointer hover:bg-[#2C2C2E] transition-colors">
              <div className="text-[10px] leading-tight">
                <p className="text-white/50">Download on the</p>
                <p className="font-semibold text-xs">App Store</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-[#1D1D1F] text-white rounded-xl px-4 py-2.5 cursor-pointer hover:bg-[#2C2C2E] transition-colors">
              <div className="text-[10px] leading-tight">
                <p className="text-white/50">Get it on</p>
                <p className="font-semibold text-xs">Google Play</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
