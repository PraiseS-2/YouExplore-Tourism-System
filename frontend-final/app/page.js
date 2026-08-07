"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Trees,
  Landmark,
  Mountain,
  Waves,
  Palette,
  CalendarDays,
  PawPrint,
  MapPinned,
  Sparkles,
  ShieldCheck,
  Compass,
  Star,
  ArrowRight,
  Leaf,
} from "lucide-react";

import api from "@/lib/api";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import CategoryCard from "@/components/CategoryCard";
import FeaturedAttractionCard from "@/components/FeaturedAttractionCard";
import EventCard from "@/components/EventCard";
import { CardGridSkeleton } from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

const categories = [
  { label: "Nature", icon: Trees },
  { label: "Culture", icon: Landmark },
  { label: "History", icon: MapPinned },
  { label: "Adventure", icon: Mountain },
  { label: "Wildlife", icon: PawPrint },
  { label: "Beach", icon: Waves },
  { label: "Arts", icon: Palette },
  { label: "Entertainment", icon: CalendarDays },
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Verified Nigerian attractions",
    description: "Real places, real cities — curated from Lagos to Kano, Calabar to Jos.",
  },
  {
    icon: Compass,
    title: "Rule-based recommendations",
    description: "Tell us your city, category and interest — get a transparent, scored match.",
  },
  {
    icon: Star,
    title: "Real traveler reviews",
    description: "Ratings and reviews from people who actually visited.",
  },
];

const FEATURED_PAGE_SIZE = 3;

export default function Home() {
  const [attractions, setAttractions] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [featuredPage, setFeaturedPage] = useState(0);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [attractionsRes, eventsRes] = await Promise.all([
        api.get("/attractions"),
        api.get("/events"),
      ]);
      setAttractions(attractionsRes.data.attractions);
      setEvents(eventsRes.data.events);
    } catch (err) {
      setError("We couldn't load attractions and events right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <Hero />

      {/* Welcome */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_20px_50px_-15px_rgba(20,40,31,0.3)]">
              <Image
                src="/images/attractions/lekki-conservation-centre.jpg"
                alt="Lekki Conservation Centre canopy walkway"
                fill
                sizes="(min-width: 1024px) 33vw, 90vw"
                className="object-cover"
              />
            </div>
            <span className="absolute -bottom-5 -right-5 flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-background">
              <Leaf size={26} />
            </span>
          </div>

          <div>
            <span className="section-eyebrow">
              <Leaf size={13} className="text-accent" /> Welcome to YouExplore
            </span>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Nigeria&apos;s tourism, made easy to explore
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              YouExplore brings together verified attractions, festivals and
              events from across Nigeria in one place. Search by city or
              category, get rule-based recommendations tailored to your
              interests, and save the destinations you want to visit next.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/attractions" className="btn-primary">
                Start Exploring <ArrowRight size={16} className="ml-2" />
              </Link>
              <Link
                href="/recommendation"
                className="focus-ring rounded text-sm font-semibold text-secondary transition-colors hover:text-primary"
              >
                Get a personalized match
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:grid-cols-3 sm:px-6 lg:px-8">
          {trustPoints.map((point) => (
            <div key={point.title} className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-muted text-primary">
                <point.icon size={22} />
              </span>
              <div>
                <p className="font-[family-name:var(--font-display)] font-semibold text-foreground">
                  {point.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Browse by interest"
            title="Explore by Category"
            subtitle="Find the kind of experience you're after, from nature reserves to city nightlife."
          />
          <div className="relative">
            <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-8">
              {categories.map((category, index) => (
                <div
                  key={category.label}
                  className="animate-rise-in w-36 shrink-0 sm:w-auto"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <CategoryCard icon={category.icon} label={category.label} />
                </div>
              ))}
            </div>
            {/* Scroll affordance hint on mobile */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-muted/40 to-transparent sm:hidden" />
          </div>
        </div>
      </section>

      {/* Featured Attractions */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <Sparkles size={13} className="text-accent" /> Handpicked for you
            </span>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Featured Attractions
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Some of the most beloved destinations across Nigeria — from coastal
              escapes to cultural landmarks.
            </p>
          </div>
          <Link
            href="/attractions"
            className="focus-ring group hidden shrink-0 items-center gap-2 rounded text-base font-semibold text-secondary transition-colors hover:text-primary lg:flex"
          >
            View all attractions
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14">
          {error ? (
            <ErrorState message={error} onRetry={loadData} />
          ) : loading ? (
            <CardGridSkeleton count={6} />
          ) : attractions.length === 0 ? (
            <p className="text-muted-foreground">No attractions available yet.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {attractions
                .slice(0, 6)
                .slice(
                  featuredPage * FEATURED_PAGE_SIZE,
                  featuredPage * FEATURED_PAGE_SIZE + FEATURED_PAGE_SIZE,
                )
                .map((attraction, index) => (
                  <div
                    key={attraction._id}
                    className="animate-rise-in"
                    style={{ animationDelay: `${index * 90}ms` }}
                  >
                    <FeaturedAttractionCard
                      attraction={attraction}
                      rank={featuredPage * FEATURED_PAGE_SIZE + index + 1}
                    />
                  </div>
                ))}
            </div>
          )}
        </div>

        {!loading && !error && attractions.slice(0, 6).length > FEATURED_PAGE_SIZE && (
          <div className="mt-10 flex items-center justify-center gap-2.5">
            {Array.from({
              length: Math.ceil(attractions.slice(0, 6).length / FEATURED_PAGE_SIZE),
            }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setFeaturedPage(i)}
                aria-label={`Show attractions page ${i + 1}`}
                aria-current={featuredPage === i}
                className={`focus-ring h-2.5 rounded-full transition-all duration-300 ${
                  featuredPage === i ? "w-7 bg-primary" : "w-2.5 bg-border hover:bg-secondary/50"
                }`}
              />
            ))}
          </div>
        )}

        <Link
          href="/attractions"
          className="btn-secondary mt-10 flex w-full items-center justify-center gap-2 lg:hidden"
        >
          View all attractions <ArrowRight size={16} />
        </Link>
      </section>

      {/* Upcoming Events */}
      <section className="bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Don't miss out"
            title="Upcoming Events"
            subtitle="Festivals, exhibitions and cultural celebrations happening soon."
            action={
              <Link href="/events" className="btn-secondary shrink-0">
                View all events <ArrowRight size={16} className="ml-2" />
              </Link>
            }
          />

          {error ? null : loading ? (
            <CardGridSkeleton count={3} />
          ) : events.length === 0 ? (
            <p className="text-muted-foreground">No upcoming events yet.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {events.slice(0, 3).map((event, index) => (
                <div
                  key={event._id}
                  className="animate-rise-in"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <EventCard event={event} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recommendation CTA */}
      <section className="relative overflow-hidden bg-primary">
        <div className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-secondary/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 size-96 rounded-full bg-accent/25 blur-3xl" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 py-24 text-center sm:px-6 lg:px-8">
          <span className="flex size-16 items-center justify-center rounded-3xl bg-primary-foreground/10 text-accent">
            <Sparkles size={30} />
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Not sure where to start?
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/85">
            Tell us your city, category and interests — we&apos;ll match you with the
            attractions and events you&apos;ll love most.
          </p>
          <Link href="/recommendation" className="btn-accent mt-4">
            Get Recommendations <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
