'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { AttractionCard } from '@/components/attraction-card'
import { EmptyState } from '@/components/empty-state'
import { Pagination } from '@/components/pagination'
import { Action } from '@/components/ui/action'
import { Input, Select } from '@/components/ui/field'
import api from "@/lib/api";
import { cn } from '@/lib/utils'

const PAGE_SIZE = 6
const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
]

export default function AttractionsPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [sort, setSort] = useState('popular')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = attractions.filter((a) => {
      const matchesQuery =
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.location.toLowerCase().includes(query.toLowerCase())
      const matchesCategory =
        activeCategory === 'all' || a.category === activeCategory
      return matchesQuery && matchesCategory
    })

    list = [...list].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      return b.reviews - a.reviews
    })
    return list
  }, [query, activeCategory, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const paged = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  return (
    <SiteShell>
      {/* Page header */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Explore attractions
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Discover {attractions.length}+ top-rated experiences across the
            world&apos;s most beautiful destinations.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setPage(1)
                }}
                placeholder="Search by name or destination"
                className="pl-11"
              />
            </div>
            <Select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="sm:w-56"
              aria-label="Sort attractions"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>

          {/* Category chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            <CategoryChip
              label="All"
              active={activeCategory === 'all'}
              onClick={() => {
                setActiveCategory('all')
                setPage(1)
              }}
            />
            {categories.map((c) => (
              <CategoryChip
                key={c.id}
                label={c.label}
                active={activeCategory === c.label}
                onClick={() => {
                  setActiveCategory(c.label)
                  setPage(1)
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{' '}
            {filtered.length === 1 ? 'result' : 'results'}
          </p>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <SlidersHorizontal className="size-4" /> {sortOptions.find((o) => o.value === sort)?.label}
          </span>
        </div>

        {paged.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paged.map((attraction) => (
                <AttractionCard key={attraction.id} attraction={attraction} />
              ))}
            </div>
            {totalPages > 1 ? (
              <div className="mt-10">
                <Pagination
                  page={current}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              </div>
            ) : null}
          </>
        ) : (
          <EmptyState
            icon={X}
            title="No attractions found"
            description="Try adjusting your search or filters to find what you're looking for."
            action={
              <Action
                variant="outline"
                onClick={() => {
                  setQuery('')
                  setActiveCategory('all')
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

function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:bg-muted',
      )}
    >
      {label}
    </button>
  )
}
