import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'DashMateAI — Drive Smarter. Earn More.',
    template: '%s | DashMateAI',
  },
  description:
    'Turn your car into a smart, money-saving machine. DashMateAI combines an OBDII hardware device with AI-powered insights for Uber drivers, delivery drivers, and everyday car owners.',
  keywords: [
    'OBDII',
    'car tracker',
    'Uber driver app',
    'expense tracking',
    'AI car diagnostics',
    'driving score',
    'DashMateAI',
  ],
  openGraph: {
    title: 'DashMateAI — Drive Smarter. Earn More.',
    description:
      'Real-time car diagnostics, AI-powered insights, and expense tracking for drivers who demand more.',
    type: 'website',
    siteName: 'DashMateAI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DashMateAI — Drive Smarter. Earn More.',
    description: 'Turn your car into a smart, money-saving machine.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
