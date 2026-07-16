"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin, Star, ImageOff, ArrowUpRight, Heart } from "lucide-react";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function AttractionCard({ attraction, initialSaved = false, onToggleSave }) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const [saved, setSaved] = useState(initialSaved);
  const [saving, setSaving] = useState(false);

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
    onToggleSave?.(next);

    try {
      if (next) {
        await api.post(`/saved-destinations/${attraction._id}`);
      } else {
        await api.delete(`/saved-destinations/${attraction._id}`);
      }
    } catch (err) {
      // A duplicate-save (400) or already-removed (404) response means our
      // optimistic state already matches the server, so there's nothing to revert.
    } finally {
      setSaving(false);
    }
  };

  return (
    <Link href={`/attractions/${attraction._id}`} className="focus-ring group block h-full rounded-3xl">
      <article className="card-surface flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[5/4] overflow-hidden bg-muted">
          {attraction.image ? (
            <Image
              src={attraction.image}
              alt={attraction.name}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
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
            className="focus-ring absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/95 text-foreground shadow-sm backdrop-blur transition-all duration-300 ease-out hover:scale-110 hover:bg-card disabled:opacity-60"
          >
            <Heart
              size={17}
              className={saved ? "text-accent" : "text-foreground"}
              fill={saved ? "currentColor" : "none"}
            />
          </button>

          {attraction.city && (
            <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
              <MapPin size={12} className="text-secondary" />
              {attraction.city}
            </span>
          )}

          {attraction.rating > 0 && (
            <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-xs font-bold text-foreground shadow-sm backdrop-blur">
              <Star size={12} className="text-accent" fill="currentColor" />
              {attraction.rating}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-5">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-secondary">
            {attraction.name}
          </h3>

          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={14} className="shrink-0" /> {attraction.city}, {attraction.state}
          </p>

          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {attraction.description}
          </p>

          <div className="mt-auto flex items-center justify-between pt-3">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              View details
            </span>
            <span className="flex size-8 items-center justify-center rounded-full bg-muted text-primary transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
