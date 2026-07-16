"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search,
  Sparkles,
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
    <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden">
      <div className="absolute inset-0">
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
        {/* Uniform tint for full-height legibility */}
        <div className="absolute inset-0 bg-primary/55" />
        {/* Extra depth near the content */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 sm:py-32 lg:px-8">
        <span
          className="animate-rise-in section-eyebrow w-fit border border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground backdrop-blur-sm"
          style={{ animationDelay: "0ms" }}
        >
          <Sparkles size={13} className="text-accent" />
          Nigeria&apos;s tourism &amp; events platform
        </span>

        <h1
          className="animate-rise-in mt-7 mb-7 max-w-4xl text-balance font-[family-name:var(--font-display)] text-5xl font-bold leading-[1.05] tracking-tight text-primary-foreground sm:text-7xl lg:text-8xl"
          style={{ animationDelay: "80ms" }}
        >
          Discover the Nigeria you haven&apos;t explored{" "}
          <span className="text-accent">yet</span>
        </h1>

        <p
          className="animate-rise-in mt-7 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85 sm:text-xl"
          style={{ animationDelay: "160ms" }}
        >
          From Lekki Conservation Centre to the Calabar Carnival — find places
          and experiences matched to your city, category and interests.
        </p>

        <form
          onSubmit={handleSearch}
          className="animate-rise-in mt-10 flex w-full max-w-2xl items-center gap-2 rounded-full bg-card p-2 pl-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] ring-1 ring-black/5 transition-shadow duration-300 focus-within:shadow-[0_20px_60px_-10px_rgba(212,160,23,0.45)] focus-within:ring-2 focus-within:ring-accent/60"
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
          <button type="submit" className="btn-accent shrink-0 !py-3">
            Search
          </button>
        </form>

        <div
          className="animate-rise-in mt-6 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "320ms" }}
        >
          <Link href="/attractions" className="btn-accent">
            Explore Attractions <ArrowRight size={16} className="ml-2" />
          </Link>
          <Link
            href="/recommendation"
            className="focus-ring-inverted inline-flex items-center justify-center rounded-full border-2 border-primary-foreground/40 bg-primary-foreground/5 px-6 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary-foreground hover:bg-primary-foreground hover:text-primary hover:shadow-lg active:translate-y-0"
          >
            Get Recommendations
          </Link>
        </div>

        <div
          className="animate-rise-in mt-12 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "400ms" }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 px-5 py-3 backdrop-blur-sm"
            >
              <stat.icon size={18} className="text-accent" />
              <p className="text-sm text-primary-foreground/90">
                <span className="font-[family-name:var(--font-display)] text-lg font-bold text-primary-foreground">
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
