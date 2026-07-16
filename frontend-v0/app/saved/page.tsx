import { Heart } from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { AttractionCard } from '@/components/attraction-card'
import { EmptyState } from '@/components/empty-state'
import { ActionLink } from '@/components/ui/action'
import { savedDestinations } from '@/lib/sample-data'

export default function SavedPage() {
  const hasSaved = savedDestinations.length > 0

  return (
    <SiteShell>
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-accent">
              <Heart className="size-6 fill-accent" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Saved destinations
              </h1>
              <p className="mt-1 text-muted-foreground">
                {hasSaved
                  ? `${savedDestinations.length} places on your wishlist`
                  : 'Your wishlist is waiting to be filled'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {hasSaved ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedDestinations.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                saved
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Heart}
            title="No saved destinations yet"
            description="Tap the heart icon on any attraction to save it here for later."
            action={
              <ActionLink href="/attractions" variant="primary" size="md">
                Explore attractions
              </ActionLink>
            }
          />
        )}
      </section>
    </SiteShell>
  )
}
