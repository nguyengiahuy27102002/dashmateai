import { cn } from '@/lib/cn'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'blue' | 'green' | 'gray' | 'orange'
  className?: string
}

export function Badge({ children, variant = 'blue', className }: BadgeProps) {
  const variants = {
    blue: 'bg-primary-50 text-primary border border-primary/10',
    green: 'bg-green-50 text-green-700 border border-green-100',
    gray: 'bg-gray-100 text-[#6E6E73] border border-gray-200',
    orange: 'bg-orange-50 text-orange-700 border border-orange-100',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
