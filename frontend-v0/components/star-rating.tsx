import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StarRating({
  rating,
  reviews,
  className,
}: {
  rating: number
  reviews?: number
  className?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-1 text-sm', className)}>
      <Star className="size-4 fill-accent text-accent" />
      <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
      {typeof reviews === 'number' ? (
        <span className="text-muted-foreground">({reviews.toLocaleString()})</span>
      ) : null}
    </span>
  )
}
