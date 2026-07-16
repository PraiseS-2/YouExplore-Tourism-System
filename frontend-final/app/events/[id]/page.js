"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, CalendarDays, Tag, ImageOff, ChevronRight, ArrowRight } from "lucide-react";

import api from "@/lib/api";
import ErrorState from "@/components/ErrorState";

export default function EventDetailsPage() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get(`/events/${id}`);
      setEvent(response.data.event);
    } catch (err) {
      setError("We couldn't load this event right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <div className="page-container max-w-4xl">
        <div className="aspect-[16/8] w-full animate-pulse rounded-3xl bg-muted" />
        <div className="mt-8 space-y-4">
          <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
          <div className="h-10 w-2/3 animate-pulse rounded-lg bg-muted" />
          <div className="h-4 w-1/2 animate-pulse rounded-lg bg-muted" />
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="page-container">
        <ErrorState message={error || "Event not found."} onRetry={load} />
      </div>
    );
  }

  return (
    <div className="page-container max-w-4xl animate-rise-in">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="focus-ring rounded transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link href="/events" className="focus-ring rounded transition-colors hover:text-foreground">
          Events
        </Link>
        <ChevronRight size={14} />
        <span className="truncate text-foreground">{event.title}</span>
      </nav>

      <div className="relative aspect-[16/8] w-full overflow-hidden rounded-3xl bg-muted">
        {event.image ? (
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageOff size={48} strokeWidth={1.5} />
          </div>
        )}
      </div>

      <span className="mt-8 inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
        {event.status}
      </span>

      <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold text-foreground">
        {event.title}
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-5 text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <CalendarDays size={18} />
          {new Date(event.date).toLocaleDateString("en-NG", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={18} />
          {event.location}
        </span>
        <span className="flex items-center gap-1.5">
          <Tag size={18} />
          {event.category}
        </span>
      </div>

      <p className="mt-8 text-lg leading-8 text-muted-foreground">{event.description}</p>

      {event.attraction && (
        <Link
          href={`/attractions/${event.attraction._id}`}
          className="card-surface group mt-10 flex items-center justify-between gap-4 p-6"
        >
          <div>
            <p className="text-sm text-muted-foreground">Held at</p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-foreground">
              {event.attraction.name}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin size={14} />
              {event.attraction.city}, {event.attraction.state}
            </p>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight size={18} />
          </span>
        </Link>
      )}
    </div>
  );
}
