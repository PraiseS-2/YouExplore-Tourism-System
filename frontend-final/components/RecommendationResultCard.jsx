"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin, Heart, ImageOff, CalendarDays, Sparkles, ArrowRight } from "lucide-react";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

const scoreTier = (score) => {
  if (score >= 80) return { label: "Excellent match", ring: "var(--accent)", text: "text-accent-text" };
  if (score >= 50) return { label: "Great match", ring: "var(--secondary)", text: "text-secondary" };
  return { label: "Good match", ring: "var(--muted-foreground)", text: "text-muted-foreground" };
};

export default function RecommendationResultCard({ result }) {
  const { attraction, score, reason, events } = result;
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const tier = scoreTier(score);

  const toggleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (saving) return;

    const next = !saved;
    setSaved(next);
    setSaving(true);

    try {
      if (next) {
        await api.post(`/saved-destinations/${attraction._id}`);
      } else {
        await api.delete(`/saved-destinations/${attraction._id}`);
      }
    } catch (err) {
      // duplicate-save / already-removed responses already match our optimistic state
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="card-surface flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[inherit] bg-muted">
        {attraction.image ? (
          <Image
            src={attraction.image}
            alt={attraction.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageOff size={32} strokeWidth={1.5} />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-black/10" />

        <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
          {attraction.category}
        </span>

        <button
          type="button"
          onClick={toggleSave}
          aria-label={saved ? "Remove from saved destinations" : "Save destination"}
          aria-pressed={saved}
          className="focus-ring absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/95 text-foreground shadow-sm backdrop-blur transition-all duration-300 ease-out hover:scale-110 disabled:opacity-60"
        >
          <Heart size={17} className={saved ? "text-accent" : "text-foreground"} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Match score badge — overlaps the image/content seam */}
      <div className="relative px-6">
        <div
          className="absolute -top-8 right-4 flex size-16 flex-col items-center justify-center rounded-full bg-card"
          style={{ boxShadow: `0 0 0 3px var(--card), 0 0 0 5px ${tier.ring}, 0 8px 20px -6px rgba(20,40,31,0.35)` }}
        >
          <span className={`font-[family-name:var(--font-display)] text-base font-bold leading-none ${tier.text}`}>
            {score}%
          </span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
            match
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-6 pb-6 pt-4">
        <div className="pr-16">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-tight text-foreground">
            {attraction.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={14} className="shrink-0" /> {attraction.city}, {attraction.state}
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-muted px-4 py-3">
          <Sparkles size={16} className="mt-0.5 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-foreground">{reason}</p>
        </div>

        {events.length > 0 && (
          <p className="flex items-center gap-1.5 text-sm font-medium text-secondary">
            <CalendarDays size={14} />
            {events.length} upcoming event{events.length === 1 ? "" : "s"}
          </p>
        )}

        <Link href={`/attractions/${attraction._id}`} className="btn-primary mt-auto w-full">
          View Details <ArrowRight size={16} className="ml-2" />
        </Link>
      </div>
    </article>
  );
}
