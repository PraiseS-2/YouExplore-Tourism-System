import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const actionVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground hover:bg-secondary shadow-sm hover:shadow-md',
        accent:
          'bg-accent text-accent-foreground hover:brightness-105 shadow-sm hover:shadow-md',
        outline:
          'border border-border bg-card text-foreground hover:bg-muted',
        ghost: 'text-foreground hover:bg-muted',
        subtle: 'bg-muted text-foreground hover:bg-border',
        destructive:
          'bg-destructive text-destructive-foreground hover:brightness-110',
      },
      size: {
        sm: 'h-9 px-4 text-sm [&_svg]:size-4',
        md: 'h-11 px-5 text-sm [&_svg]:size-4',
        lg: 'h-12 px-7 text-base [&_svg]:size-5',
        icon: 'size-11 [&_svg]:size-5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

type ActionVariants = VariantProps<typeof actionVariants>

export function Action({
  className,
  variant,
  size,
  ...props
}: ComponentProps<'button'> & ActionVariants) {
  return (
    <button
      className={cn(actionVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export function ActionLink({
  className,
  variant,
  size,
  ...props
}: ComponentProps<typeof Link> & ActionVariants) {
  return (
    <Link
      className={cn(actionVariants({ variant, size, className }))}
      {...props}
    />
  )
}
