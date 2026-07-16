import Image from 'next/image'
import { ArrowRight, Compass, Headphones, ShieldCheck } from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { Hero } from '@/components/hero'
import { SectionHeader } from '@/components/section-header'
import { CategoryCard } from '@/components/category-card'
import { AttractionCard } from '@/components/attraction-card'
import { EventCard } from '@/components/event-card'
import { ActionLink } from '@/components/ui/action'
import {
  attractions,
  categories,
  events,
} from '@/lib/sample-data'

const perks = [
  {
    icon: ShieldCheck,
    title: 'Trusted & secure',
    description:
      'Verified listings, secure booking, and honest reviews from real travelers.',
  },
  {
    icon: Compass,
    title: 'Personalized picks',
    description:
      'Smart recommendations tailored to your interests and travel style.',
  },
  {
    icon: Headphones,
    title: '24/7 support',
    description: 'Our travel experts are here to help you around the clock.',
  },
]

export default function HomePage() {
  const featured = attractions.filter((a) => a.featured)

  return (
    <SiteShell>
      <Hero />

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse by interest"
          title="What kind of experience are you after?"
          description="From sun-soaked beaches to cultural landmarks, find experiences that match your mood."
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured attractions */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Handpicked for you"
            title="Featured attractions"
            description="The most loved destinations, chosen by our community of explorers."
            action={
              <ActionLink href="/attractions" variant="outline" size="md">
                View all <ArrowRight />
              </ActionLink>
            }
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((attraction) => (
              <AttractionCard key={attraction.id} attraction={attraction} />
            ))}
          </div>
        </div>
      </section>

      {/* Recommendation CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 sm:px-12 lg:py-16">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
            <Image
              src="/images/attraction-waterfall.png"
              alt="Rainforest waterfall"
              fill
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <div className="relative max-w-xl">
            <h2 className="text-balance font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
              Not sure where to go next?
            </h2>
            <p className="mt-3 text-pretty leading-relaxed text-primary-foreground/90">
              Answer a few quick questions and we&apos;ll craft a list of
              destinations perfectly matched to your travel style.
            </p>
            <ActionLink
              href="/recommendation"
              variant="accent"
              size="lg"
              className="mt-6"
            >
              Get recommendations <ArrowRight />
            </ActionLink>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Don't miss out"
            title="Upcoming events"
            description="Concerts, festivals, and cultural moments happening near your next destination."
            action={
              <ActionLink href="/events" variant="outline" size="md">
                All events <ArrowRight />
              </ActionLink>
            }
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {events.slice(0, 4).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {perks.map((perk) => (
            <div
              key={perk.title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-secondary">
                <perk.icon className="size-6" />
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {perk.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {perk.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  )
}
