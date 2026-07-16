import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  Check,
  ChevronRight,
  Clock,
  MapPin,
  Share2,
  Users,
} from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { StarRating } from '@/components/star-rating'
import { AttractionCard } from '@/components/attraction-card'
import { SectionHeader } from '@/components/section-header'
import { BookingPanel } from '@/components/booking-panel'
import api from "@/lib/api";

const highlights = [
  'Skip-the-line entry included',
  'Expert local guide',
  'Small group experience',
  'Free cancellation up to 24h',
  'Instant confirmation',
  'Photo stops at key viewpoints',
]

const reviews = [
  {
    name: 'Sofia L.',
    date: 'June 2026',
    rating: 5,
    text: 'Absolutely magical experience. Our guide was incredibly knowledgeable and the views were breathtaking.',
  },
  {
    name: 'James P.',
    date: 'May 2026',
    rating: 5,
    text: 'Well organized from start to finish. Highly recommend booking in advance — it fills up fast!',
  },
  {
    name: 'Amara K.',
    date: 'April 2026',
    rating: 4,
    text: 'Beautiful spot and great value. Would have loved a little more free time to explore on our own.',
  },
]

export default async function AttractionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const attraction = attractions.find((a) => a.id === id)

  if (!attraction) notFound()

  const related = attractions.filter((a) => a.id !== attraction.id).slice(0, 3)
  const gallery = [
    attraction.image,
    '/images/attraction-city.png',
    '/images/attraction-waterfall.png',
  ]

  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link href="/attractions" className="hover:text-foreground">
            Attractions
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{attraction.name}</span>
        </nav>

        {/* Title */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-secondary">
              {attraction.category}
            </span>
            <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {attraction.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <StarRating rating={attraction.rating} reviews={attraction.reviews} />
              <span className="flex items-center gap-1">
                <MapPin className="size-4" /> {attraction.location}
              </span>
            </div>
          </div>
          <button className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted">
            <Share2 className="size-4" /> Share
          </button>
        </div>

        {/* Gallery */}
        <div className="mt-6 grid gap-3 overflow-hidden rounded-3xl sm:grid-cols-4 sm:grid-rows-2">
          <div className="relative aspect-[4/3] sm:col-span-2 sm:row-span-2 sm:aspect-auto">
            <Image
              src={gallery[0] || '/placeholder.svg'}
              alt={attraction.name}
              fill
              priority
              className="object-cover"
            />
          </div>
          {gallery.slice(1).map((src, i) => (
            <div
              key={i}
              className="relative hidden aspect-[4/3] sm:col-span-2 sm:block"
            >
              <Image
                src={src || '/placeholder.svg'}
                alt={`${attraction.name} view ${i + 2}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Content + booking */}
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {/* Quick facts */}
            <div className="flex flex-wrap gap-6 border-b border-border pb-6">
              <Fact icon={Clock} label="Duration" value={attraction.duration} />
              <Fact icon={Users} label="Group size" value="Up to 12" />
              <Fact icon={MapPin} label="Location" value={attraction.location} />
            </div>

            <div className="py-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                About this experience
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {attraction.description} Immerse yourself in a carefully curated
                journey led by passionate local guides who bring every corner to
                life. Whether you&apos;re a first-time visitor or a seasoned
                traveler, this experience blends iconic highlights with hidden
                gems for a truly memorable day.
              </p>
            </div>

            <div className="border-t border-border py-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                What&apos;s included
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="flex size-5 items-center justify-center rounded-full bg-muted text-secondary">
                      <Check className="size-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border py-6">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Reviews
                </h2>
                <StarRating
                  rating={attraction.rating}
                  reviews={attraction.reviews}
                />
              </div>
              <div className="mt-4 flex flex-col gap-4">
                {reviews.map((review) => (
                  <div
                    key={review.name}
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-full bg-muted font-semibold text-secondary">
                          {review.name[0]}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {review.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {review.date}
                          </p>
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {review.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking sidebar */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <BookingPanel price={attraction.price} />
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-16">
          <SectionHeader
            title="You might also like"
            description="More experiences travelers loved."
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <AttractionCard key={a.id} attraction={a} />
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  )
}

function Fact({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-secondary">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-foreground">{value}</p>
      </div>
    </div>
  )
}
