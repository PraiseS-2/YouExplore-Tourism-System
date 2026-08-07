"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search,
  Users,
  MapPinned,
  CalendarHeart,
  Compass,
  ArrowRight,
} from "lucide-react";

const stats = [
  { icon: MapPinned, value: "50+", label: "Attractions" },
  { icon: Compass, value: "13+", label: "Nigerian cities" },
  { icon: CalendarHeart, value: "30+", label: "Events & festivals" },
];

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    router.push(`/attractions?${params.toString()}`);
  };

  return (
    <section className="relative">
      {/* Image block — inset like a framed photo card, echoing the page shell */}
      <div className="px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8">
        <div className="relative h-[56vh] min-h-[24rem] overflow-hidden rounded-3xl sm:h-[64vh]">
          <div className="animate-slow-zoom absolute inset-0">
            <Image
              src="/images/hero.jpg"
              alt="Scenic Nigerian landscape"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/35 to-primary/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-transparent" />

          {/* Badge chip */}
          <span
            className="animate-rise-in absolute left-6 top-6 flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 py-1.5 pl-1.5 pr-4 text-xs font-medium text-primary-foreground backdrop-blur-sm sm:left-10 sm:top-8"
            style={{ animationDelay: "0ms" }}
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Users size={13} />
            </span>
            Trusted by explorers across Nigeria
          </span>

          <div className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-10 sm:pb-14 lg:px-14">
            <h1
              className="animate-rise-in max-w-3xl text-balance font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.08] tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "80ms" }}
            >
              Discover the Nigeria you haven&apos;t explored{" "}
              <span className="text-accent">yet</span>
            </h1>

            <p
              className="animate-rise-in mt-5 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/85 sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              From Lekki Conservation Centre to the Calabar Carnival — find
              places and experiences matched to your city, category and
              interests.
            </p>
          </div>
        </div>
      </div>

      {/* Search bar — overlaps the photo card's bottom edge */}
      <div className="relative z-10 mx-auto -mt-8 max-w-3xl px-4 sm:-mt-9 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="animate-rise-in flex w-full items-center gap-2 rounded-full bg-card p-2 pl-6 shadow-[0_20px_50px_-15px_rgba(20,40,31,0.35)] ring-1 ring-black/5 transition-shadow duration-300 focus-within:shadow-[0_20px_60px_-10px_rgba(212,160,23,0.45)] focus-within:ring-2 focus-within:ring-accent/60"
          style={{ animationDelay: "240ms" }}
        >
          <Search size={20} className="shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search attractions, cities, categories…"
            className="min-w-0 flex-1 border-0 bg-transparent py-3 text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button type="submit" className="btn-primary shrink-0 !py-3">
            Search
          </button>
        </form>
      </div>

      {/* CTAs + stats — on the page background, below the overlapping search bar */}
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-8">
        <div
          className="animate-rise-in flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: "320ms" }}
        >
          <Link href="/attractions" className="btn-primary">
            Explore Attractions <ArrowRight size={16} className="ml-2" />
          </Link>
          <Link href="/recommendation" className="btn-secondary">
            Get Recommendations
          </Link>
        </div>

        <div
          className="animate-rise-in mt-10 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "400ms" }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-5 py-3"
            >
              <stat.icon size={18} className="text-primary" />
              <p className="text-sm text-muted-foreground">
                <span className="font-[family-name:var(--font-display)] text-lg font-bold text-foreground">
                  {stat.value}
                </span>{" "}
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
