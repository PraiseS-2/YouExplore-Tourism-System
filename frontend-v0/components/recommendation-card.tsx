import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Sparkles } from 'lucide-react'
import { StarRating } from '@/components/star-rating'
import type { Recommendation } from '@/lib/types'

export function RecommendationCard({ item }: { item: Recommendation }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={item.image || '/placeholder.svg'}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          <Sparkles className="size-3.5" /> {item.matchScore}% match
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-secondary">
            {item.category}
          </span>
          <StarRating rating={item.rating} />
        </div>
        <h3 className="font-display text-lg font-semibold text-foreground">
          {item.name}
        </h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5" /> {item.location}
        </p>
        <p className="mt-1 rounded-xl bg-muted/60 p-3 text-sm leading-relaxed text-muted-foreground">
          {item.reason}
        </p>
        <Link
          href="/attractions"
          className="mt-auto pt-2 text-sm font-semibold text-secondary hover:text-primary"
        >
          Explore this place →
        </Link>
      </div>
    </article>
  )
}
