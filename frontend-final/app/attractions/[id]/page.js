"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Heart, CalendarDays, ImageOff, Send, ChevronRight } from "lucide-react";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import ErrorState from "@/components/ErrorState";

export default function AttractionDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [attraction, setAttraction] = useState(null);
  const [events, setEvents] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);

    try {
      const [attractionRes, reviewsRes] = await Promise.all([
        api.get(`/attractions/${id}`),
        api.get(`/reviews/${id}`),
      ]);

      setAttraction(attractionRes.data.attraction);
      setEvents(attractionRes.data.events);
      setReviews(reviewsRes.data.reviews);

      if (isAuthenticated) {
        const savedRes = await api.get("/saved-destinations");
        setSaved(savedRes.data.saved.some((item) => item.attraction?._id === id));
      }
    } catch (err) {
      setError("We couldn't load this attraction right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isAuthenticated]);

  const toggleSave = async () => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    setSaving(true);
    try {
      if (saved) {
        await api.delete(`/saved-destinations/${id}`);
        setSaved(false);
      } else {
        await api.post(`/saved-destinations/${id}`);
        setSaved(true);
      }
    } catch (err) {
      // no-op: state already reflects intent, backend duplicate/404 is non-fatal here
    } finally {
      setSaving(false);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setReviewError(null);

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    setSubmittingReview(true);
    try {
      const { data } = await api.post(`/reviews/${id}`, { rating, comment });
      setReviews((prev) => [data.review, ...prev]);
      setComment("");
      setRating(5);
    } catch (err) {
      setReviewError(err.response?.data?.message || "Failed to submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="aspect-[16/7] w-full animate-pulse rounded-3xl bg-muted" />
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
            <div className="h-10 w-2/3 animate-pulse rounded-lg bg-muted" />
            <div className="h-4 w-1/3 animate-pulse rounded-lg bg-muted" />
          </div>
          <div className="h-64 animate-pulse rounded-3xl bg-muted" />
        </div>
      </div>
    );
  }

  if (error || !attraction) {
    return (
      <div className="page-container">
        <ErrorState message={error || "Attraction not found."} onRetry={load} />
      </div>
    );
  }

  return (
    <div className="page-container animate-rise-in">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="focus-ring rounded transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link href="/attractions" className="focus-ring rounded transition-colors hover:text-foreground">
          Attractions
        </Link>
        <ChevronRight size={14} />
        <span className="truncate text-foreground">{attraction.name}</span>
      </nav>

      <div className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl bg-muted">
        {attraction.image ? (
          <Image
            src={attraction.image}
            alt={attraction.name}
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

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <span className="rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-primary">
            {attraction.category}
          </span>

          <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold text-foreground">
            {attraction.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin size={18} />
              {attraction.city}, {attraction.state}
            </span>
            {attraction.rating > 0 && (
              <span className="flex items-center gap-1.5 font-semibold text-accent-text">
                <Star size={18} fill="currentColor" />
                {attraction.rating}
              </span>
            )}
          </div>

          <p className="mt-8 text-lg leading-8 text-muted-foreground">{attraction.description}</p>

          <button
            onClick={toggleSave}
            disabled={saving}
            className={saved ? "btn-primary mt-8" : "btn-secondary mt-8"}
          >
            <Heart
              size={18}
              className={`mr-2 transition-transform duration-300 ${saved ? "scale-110" : ""}`}
              fill={saved ? "currentColor" : "none"}
            />
            {saved ? "Saved" : "Save Destination"}
          </button>

          <section className="mt-16">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
              Related Events
            </h2>

            {events.length === 0 ? (
              <p className="mt-4 text-muted-foreground">No events scheduled for this attraction yet.</p>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {events.map((event) => (
                  <Link
                    key={event._id}
                    href={`/events/${event._id}`}
                    className="card-surface flex flex-col gap-2 p-5"
                  >
                    <h3 className="font-semibold text-foreground">{event.title}</h3>
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <CalendarDays size={14} />
                      {new Date(event.date).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside>
          <div className="card-surface p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
              Reviews ({reviews.length})
            </h2>

            <form onSubmit={submitReview} className="mt-5 flex flex-col gap-3 border-b border-border pb-6">
              {reviewError && <p className="text-sm text-destructive">{reviewError}</p>}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} stars`}
                    className="focus-ring rounded transition-transform duration-150 hover:scale-125"
                  >
                    <Star
                      size={22}
                      className={`transition-colors duration-150 ${
                        value <= rating ? "text-accent" : "text-muted-foreground"
                      }`}
                      fill={value <= rating ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={isAuthenticated ? "Share your experience…" : "Log in to leave a review"}
                className="input-field min-h-24 resize-none"
                required
              />
              <button type="submit" disabled={submittingReview} className="btn-primary self-end px-4 py-2 text-sm">
                <Send size={14} className="mr-1.5" />
                {submittingReview ? "Posting…" : "Post review"}
              </button>
            </form>

            <div className="mt-5 flex flex-col gap-5">
              {reviews.length === 0 ? (
                <p className="text-sm text-muted-foreground">No reviews yet — be the first.</p>
              ) : (
                reviews.map((review) => (
                  <div key={review._id} className="flex gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-primary">
                      {(review.user?.name || "T").trim()[0]?.toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {review.user?.name || "Traveler"}
                        </span>
                        <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-accent-text">
                          <Star size={12} fill="currentColor" />
                          {review.rating}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
