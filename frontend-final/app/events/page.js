"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, CalendarOff } from "lucide-react";

import api from "@/lib/api";
import EventCard from "@/components/EventCard";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { CardGridSkeleton } from "@/components/LoadingState";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/events");
      setEvents(response.data.events);
    } catch (err) {
      setError("We couldn't load events right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!search) return events;
    return events.filter(
      (event) =>
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase()),
    );
  }, [events, search]);

  return (
    <div className="page-container animate-rise-in">
      <span className="section-eyebrow">Festivals &amp; celebrations</span>
      <h1 className="section-title mt-4">Upcoming Events</h1>
      <p className="section-subtitle">
        Festivals, exhibitions and cultural celebrations happening across Nigeria.
      </p>

      <div className="card-surface relative mt-10 max-w-md p-2">
        <Search size={18} className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search events…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border-0 bg-transparent py-2.5 pl-11 pr-4 text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        {loading ? (
          "Loading…"
        ) : (
          <>
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
            {events.length} event{events.length === 1 ? "" : "s"}
          </>
        )}
      </p>

      <div className="mt-6">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : loading ? (
          <CardGridSkeleton count={6} />
        ) : filtered.length === 0 ? (
          <EmptyState icon={CalendarOff} title="No events found" description="Try a different search term." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
