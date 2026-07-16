import Image from 'next/image'
import { SearchBar } from '@/components/search-bar'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-mountain.png"
          alt="Aerial view of green mountains and a coastal road at golden hour"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-primary/20" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-start px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <span className="rounded-full bg-card/15 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur">
          Discover your next adventure
        </span>
        <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-bold leading-tight tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
          Explore extraordinary places and unforgettable events
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/90">
          Find top-rated attractions, book local experiences, and get
          personalized recommendations tailored to how you love to travel.
        </p>

        <div className="mt-8 w-full max-w-4xl">
          <SearchBar />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-primary-foreground/90">
          <span>
            <span className="text-xl font-bold text-primary-foreground">2,400+</span>{' '}
            attractions
          </span>
          <span>
            <span className="text-xl font-bold text-primary-foreground">180+</span>{' '}
            destinations
          </span>
          <span>
            <span className="text-xl font-bold text-primary-foreground">50k+</span>{' '}
            happy travelers
          </span>
        </div>
      </div>
    </section>
  )
}
