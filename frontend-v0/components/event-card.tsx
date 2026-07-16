import Image from 'next/image'
import { CalendarDays, Clock, MapPin } from 'lucide-react'
import { ActionLink } from '@/components/ui/action'
import type { EventItem } from '@/lib/types'

export function EventCard({ event }: { event: EventItem }) {
  const [month, day] = event.date.split(' ')
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:flex-row">
      <div className="relative aspect-video shrink-0 overflow-hidden sm:aspect-auto sm:w-56">
        <Image
          src={event.image || '/placeholder.svg'}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 flex flex-col items-center rounded-xl bg-card/95 px-3 py-1.5 text-center backdrop-blur">
          <span className="text-xs font-semibold uppercase text-secondary">
            {month}
          </span>
          <span className="font-display text-lg font-bold leading-none text-foreground">
            {day?.replace(',', '')}
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="w-fit rounded-full bg-muted px-3 py-1 text-xs font-medium text-secondary">
          {event.category}
        </span>
        <h3 className="font-display text-lg font-semibold text-foreground">
          {event.title}
        </h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5" /> {event.location}
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5" /> {event.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" /> {event.time}
          </span>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {event.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-display text-base font-bold text-foreground">
            {event.price === 0 ? 'Free' : `$${event.price}`}
          </span>
          <ActionLink href="/events" variant="outline" size="sm">
            View details
          </ActionLink>
        </div>
      </div>
    </article>
  )
}
