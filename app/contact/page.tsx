'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageSquare, Twitter, Linkedin } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

type FormState = 'idle' | 'sending' | 'sent'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [state, setState] = useState<FormState>('idle')

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setState('sending')
    // Simulated submission
    setTimeout(() => setState('sent'), 1500)
  }

  const inputBase =
    'w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#1D1D1F] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all'

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-white text-center">
        <div className="max-w-xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-5">Contact Us</Badge>
            <h1 className="text-5xl font-bold tracking-tight text-[#1D1D1F]">
              We'd love to hear from you
            </h1>
            <p className="mt-5 text-[#6E6E73] leading-relaxed">
              Questions about the product, your order, or a partnership? We
              typically respond within a few hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-5 gap-12">
          {/* Left — contact info */}
          <motion.div
            className="md:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-[#F5F5F7] rounded-2xl p-6 border border-gray-100">
              <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mb-3">
                <Mail size={18} className="text-primary" />
              </div>
              <h3 className="font-semibold text-[#1D1D1F] mb-1">Email Us</h3>
              <p className="text-sm text-[#6E6E73]">hello@dashmateai.com</p>
              <p className="text-xs text-[#6E6E73] mt-1">
                Typically replies within 4 hours
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-2xl p-6 border border-gray-100">
              <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mb-3">
                <MessageSquare size={18} className="text-primary" />
              </div>
              <h3 className="font-semibold text-[#1D1D1F] mb-1">Live Chat</h3>
              <p className="text-sm text-[#6E6E73]">
                Available Mon–Fri, 9am–6pm PST
              </p>
              <p className="text-xs text-[#6E6E73] mt-1">
                Chat with us from the app
              </p>
            </div>

            <div className="bg-[#F5F5F7] rounded-2xl p-6 border border-gray-100">
              <h3 className="font-semibold text-[#1D1D1F] mb-3">
                Follow Us
              </h3>
              <div className="flex gap-3">
                {[
                  { icon: Twitter, label: 'Twitter', href: '#' },
                  { icon: Linkedin, label: 'LinkedIn', href: '#' },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#6E6E73] hover:text-primary hover:border-primary/30 transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            className="md:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {state === 'sent' ? (
              <div className="bg-green-50 border border-green-100 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className="text-xl font-bold text-[#1D1D1F] mb-2">
                  Message sent!
                </h3>
                <p className="text-[#6E6E73] text-sm">
                  We'll get back to you at <strong>{form.email}</strong> within a
                  few hours.
                </p>
                <button
                  onClick={() => {
                    setState('idle')
                    setForm({ name: '', email: '', subject: '', message: '' })
                  }}
                  className="mt-5 text-sm text-primary hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-[#1D1D1F] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Alex Johnson"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#1D1D1F] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@example.com"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold text-[#1D1D1F] mb-1.5"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className={inputBase}
                  >
                    <option value="">Select a topic</option>
                    <option value="product">Product Question</option>
                    <option value="order">Order & Shipping</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#1D1D1F] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    className={`${inputBase} resize-none`}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={state === 'sending'}
                >
                  {state === 'sending' ? 'Sending...' : 'Send Message'}
                </Button>

                <p className="text-xs text-[#6E6E73] text-center">
                  By submitting, you agree to our{' '}
                  <a href="#" className="underline hover:text-primary">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  )
}
