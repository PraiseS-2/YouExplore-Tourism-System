"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin, Star, Heart, ImageOff, ArrowUpRight } from "lucide-react";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function FeaturedAttractionCard({ attraction, rank }) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const [saved, setSaved] = useState(false);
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
    <Link
      href={`/attractions/${attraction._id}`}
      className="focus-ring group block overflow-hidden rounded-3xl border border-border bg-card shadow-[0_1px_2px_rgba(20,40,31,0.06)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_28px_50px_-16px_rgba(20,40,31,0.25)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {attraction.image ? (
          <Image
            src={attraction.image}
            alt={attraction.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageOff size={32} strokeWidth={1.5} />
          </div>
        )}

        {/* Rank numeral watermark */}
        <span className="pointer-events-none absolute -left-2 -top-6 font-[family-name:var(--font-display)] text-[7rem] font-bold leading-none text-primary-foreground/15">
          {String(rank).padStart(2, "0")}
        </span>

        {/* Base gradient for legibility, deepens on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

        <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
          {attraction.category}
        </span>

        <button
          type="button"
          onClick={toggleSave}
          aria-label={saved ? "Remove from saved destinations" : "Save destination"}
          aria-pressed={saved}
          className="focus-ring absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-card/95 text-foreground shadow-sm backdrop-blur transition-all duration-300 ease-out hover:scale-110 disabled:opacity-60"
        >
          <Heart size={18} className={saved ? "text-accent" : "text-foreground"} fill={saved ? "currentColor" : "none"} />
        </button>

        {/* Content overlaid on the image, bottom-anchored */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          {attraction.rating > 0 && (
            <span className="mb-2 flex w-fit items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-xs font-bold text-foreground shadow-sm backdrop-blur">
              <Star size={12} className="text-accent" fill="currentColor" />
              {attraction.rating}
            </span>
          )}
          <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-white">
            {attraction.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/80">
            <MapPin size={13} className="shrink-0" /> {attraction.city}, {attraction.state}
          </p>

          <p className="mt-3 line-clamp-2 max-h-0 text-sm leading-relaxed text-white/85 opacity-0 transition-all duration-500 ease-out group-hover:max-h-16 group-hover:opacity-100">
            {attraction.description}
          </p>

          <span className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-accent opacity-0 transition-all duration-500 ease-out group-hover:translate-x-1 group-hover:opacity-100">
            View details <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
