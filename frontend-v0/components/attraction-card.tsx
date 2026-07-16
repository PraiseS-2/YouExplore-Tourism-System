'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Heart, MapPin } from 'lucide-react'
import { StarRating } from '@/components/star-rating'
import type { Attraction } from '@/lib/types'
import { cn } from '@/lib/utils'

export function AttractionCard({
  attraction,
  saved = false,
}: {
  attraction: Attraction
  saved?: boolean
}) {
  const [isSaved, setIsSaved] = useState(saved)

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/attractions/${attraction.id}`}>
          <Image
            src={attraction.image || '/placeholder.svg'}
            alt={attraction.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {attraction.category}
        </span>
        <button
          type="button"
          onClick={() => setIsSaved((v) => !v)}
          aria-label={isSaved ? 'Remove from saved' : 'Save destination'}
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur transition-colors hover:bg-card"
        >
          <Heart
            className={cn(
              'size-4 transition-colors',
              isSaved && 'fill-accent text-accent',
            )}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/attractions/${attraction.id}`}>
            <h3 className="font-display text-base font-semibold text-foreground transition-colors hover:text-secondary">
              {attraction.name}
            </h3>
          </Link>
          <StarRating rating={attraction.rating} className="shrink-0" />
        </div>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5" /> {attraction.location}
        </p>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {attraction.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-sm text-muted-foreground">
            {attraction.duration}
          </span>
          <span className="font-display text-lg font-bold text-foreground">
            ${attraction.price}
            <span className="text-sm font-normal text-muted-foreground">
              {' '}
              / person
            </span>
          </span>
        </div>
      </div>
    </article>
  )
}
