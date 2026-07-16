import Link from 'next/link'
import { RefreshCw, Sparkles } from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { RecommendationCard } from '@/components/recommendation-card'
import { ActionLink } from '@/components/ui/action'
import { recommendations } from '@/lib/sample-data'

export default async function RecommendationResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ interests?: string; budget?: string; pace?: string }>
}) {
  const { interests = '', budget = 'Moderate', pace = 'Balanced' } =
    await searchParams
  const interestList = interests.split(',').filter(Boolean)

  // Wire to backend later: results come from api.post('/recommendations', ...)
  return (
    <SiteShell>
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-secondary">
            <Sparkles className="size-4" /> Your matches are ready
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Destinations picked just for you
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Based on your preferences, we found {recommendations.length}{' '}
            destinations we think you&apos;ll love.
          </p>

          {/* Preference summary */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {interestList.map((i) => (
              <span
                key={i}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-foreground"
              >
                {i}
              </span>
            ))}
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
              {budget} budget
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
              {pace} pace
            </span>
            <ActionLink
              href="/recommendation"
              variant="ghost"
              size="sm"
              className="ml-1"
            >
              <RefreshCw /> Refine
            </ActionLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((item) => (
            <RecommendationCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-border bg-card px-6 py-10 text-center">
          <h2 className="font-display text-xl font-bold text-foreground">
            Want to explore more options?
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Browse our full collection of attractions or adjust your preferences
            for a fresh set of recommendations.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ActionLink href="/attractions" variant="primary" size="md">
              Browse all attractions
            </ActionLink>
            <ActionLink href="/recommendation" variant="outline" size="md">
              Start over
            </ActionLink>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Not quite right?{' '}
          <Link href="/attractions" className="font-medium text-secondary hover:text-primary">
            Explore everything instead
          </Link>
        </p>
      </section>
    </SiteShell>
  )
}
