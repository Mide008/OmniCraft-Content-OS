import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-border bg-secondary text-muted-foreground',
        gold: 'border-gold-500/30 bg-gold-500/10 text-gold-500',
        green: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500',
        blue: 'border-blue-500/30 bg-blue-500/10 text-blue-500',
        purple: 'border-purple-500/30 bg-purple-500/10 text-purple-500',
        red: 'border-red-500/30 bg-red-500/10 text-red-500',
        teal: 'border-teal-500/30 bg-teal-500/10 text-teal-500',
        outline: 'border-border bg-transparent text-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
