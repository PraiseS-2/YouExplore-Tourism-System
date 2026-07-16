'use client'

import { useState, type FormEvent } from 'react'
import { Calendar, MapPin, Search, Tag } from 'lucide-react'
import { Action } from '@/components/ui/action'
import { cn } from '@/lib/utils'

export function SearchBar({
  className,
  onSearch,
}: {
  className?: string
  onSearch?: (values: { destination: string; date: string; category: string }) => void
}) {
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [category, setCategory] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // Wire to backend later: api.get('/attractions', { params: { destination, date, category } })
    onSearch?.({ destination, date, category })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex flex-col gap-2 rounded-3xl border border-border bg-card p-2 shadow-lg md:flex-row md:items-center md:rounded-full',
        className,
      )}
    >
      <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-2 transition-colors focus-within:bg-muted md:rounded-full">
        <MapPin className="size-5 shrink-0 text-secondary" />
        <span className="flex flex-1 flex-col">
          <span className="text-xs font-medium text-muted-foreground">Where</span>
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Search destinations"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </span>
      </label>

      <span className="hidden h-8 w-px bg-border md:block" />

      <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-2 transition-colors focus-within:bg-muted md:rounded-full">
        <Calendar className="size-5 shrink-0 text-secondary" />
        <span className="flex flex-1 flex-col">
          <span className="text-xs font-medium text-muted-foreground">When</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-transparent text-sm text-foreground outline-none"
          />
        </span>
      </label>

      <span className="hidden h-8 w-px bg-border md:block" />

      <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-2 transition-colors focus-within:bg-muted md:rounded-full">
        <Tag className="size-5 shrink-0 text-secondary" />
        <span className="flex flex-1 flex-col">
          <span className="text-xs font-medium text-muted-foreground">Category</span>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Any experience"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </span>
      </label>

      <Action type="submit" size="lg" className="md:size-14 md:px-0" aria-label="Search">
        <Search />
        <span className="md:hidden">Search</span>
      </Action>
    </form>
  )
}
