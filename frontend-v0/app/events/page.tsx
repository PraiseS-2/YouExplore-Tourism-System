'use client'

import { useMemo, useState } from 'react'
import { CalendarX, Search } from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { EventCard } from '@/components/event-card'
import { EmptyState } from '@/components/empty-state'
import { Action } from '@/components/ui/action'
import { Input } from '@/components/ui/field'
import api from "@/lib/api";
import { cn } from '@/lib/utils'

const filters = ['All', 'Music', 'Culture', 'Food', 'Wellness']

export default function EventsPage() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () =>
      events.filter((e) => {
        const matchesQuery =
          e.title.toLowerCase().includes(query.toLowerCase()) ||
          e.location.toLowerCase().includes(query.toLowerCase())
        const matchesCategory = active === 'All' || e.category === active
        return matchesQuery && matchesCategory
      }),
    [query, active],
  )

  return (
    <SiteShell>
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Upcoming events
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Concerts, festivals, food markets, and cultural moments — find
            something unforgettable near your next destination.
          </p>

          <div className="relative mt-6 max-w-xl">
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events or locations"
              className="pl-11"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  active === f
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:bg-muted',
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {filtered.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={CalendarX}
            title="No events found"
            description="There are no events matching your search right now. Try a different filter."
            action={
              <Action
                variant="outline"
                onClick={() => {
                  setQuery('')
                  setActive('All')
                }}
              >
                Clear filters
              </Action>
            }
          />
        )}
      </section>
    </SiteShell>
  )
}
