import Link from 'next/link'
import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

const navigation = {
  product: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Product', href: '/product' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '#' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
}

const socials = [
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="bg-[#F5F5F7] border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="font-bold text-[#1D1D1F] tracking-tight">
                DashMateAI
              </span>
            </Link>
            <p className="text-sm text-[#6E6E73] leading-relaxed max-w-xs">
              Turn your car into a smart, money-saving machine. Built for drivers
              who demand more from every mile.
            </p>
            <div className="flex items-center gap-2.5 mt-6">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#6E6E73] hover:text-primary hover:border-primary/30 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {[
            { title: 'Product', links: navigation.product },
            { title: 'Company', links: navigation.company },
            { title: 'Legal', links: navigation.legal },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-xs font-semibold tracking-widest text-[#1D1D1F] uppercase mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#6E6E73]">
            © {new Date().getFullYear()} DashMateAI, Inc. All rights reserved.
          </p>
          <p className="text-xs text-[#6E6E73]">
            Made for drivers who drive smarter.
          </p>
        </div>
      </div>
    </footer>
  )
}
