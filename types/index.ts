import type { ReactNode } from 'react'

export interface Feature {
  icon: ReactNode
  title: string
  description: string
  color: string
}

export interface PricingTier {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  highlighted?: boolean
  badge?: string
}

export interface Step {
  number: string
  title: string
  description: string
  icon: ReactNode
}

export interface Stat {
  value: string
  label: string
}

export interface NavLink {
  href: string
  label: string
}
