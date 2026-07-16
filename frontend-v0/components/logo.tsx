import Link from 'next/link'
import { Compass } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2 font-display', className)}
    >
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-xl',
          inverted ? 'bg-card text-primary' : 'bg-primary text-primary-foreground',
        )}
      >
        <Compass className="size-5" />
      </span>
      <span
        className={cn(
          'text-lg font-bold tracking-tight',
          inverted ? 'text-card' : 'text-foreground',
        )}
      >
        You<span className={inverted ? 'text-accent' : 'text-secondary'}>Explore</span>
      </span>
    </Link>
  )
}
