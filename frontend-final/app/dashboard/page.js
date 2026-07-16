"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Heart,
  Sparkles,
  Star,
  MapPinned,
  CalendarDays,
  Compass,
  User,
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import AttractionCard from "@/components/AttractionCard";
import ActivityChart from "@/components/ActivityChart";
import EmptyState from "@/components/EmptyState";
import { CardGridSkeleton } from "@/components/LoadingState";

const quickActions = [
  {
    href: "/attractions",
    label: "Explore Attractions",
    description: "Browse tourist attractions across Nigeria.",
    icon: MapPinned,
  },
  {
    href: "/events",
    label: "Browse Events",
    description: "Find festivals and cultural celebrations.",
    icon: CalendarDays,
  },
  {
    href: "/recommendation",
    label: "Get Recommendations",
    description: "Match your city, category and interests.",
    icon: Compass,
  },
  {
    href: "/profile",
    label: "View Profile",
    description: "Manage your account details.",
    icon: User,
  },
];

const DAY_MS = 24 * 60 * 60 * 1000;

const countRecent = (items, days = 7) => {
  const cutoff = Date.now() - days * DAY_MS;
  return items.filter((item) => item.created_at && new Date(item.created_at).getTime() >= cutoff)
    .length;
};

function DashboardContent() {
  const { user } = useAuth();

  const [saved, setSaved] = useState([]);
  const [history, setHistory] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [savedRes, historyRes, reviewsRes] = await Promise.all([
          api.get("/saved-destinations"),
          api.get("/recommendation/history"),
          api.get("/reviews/mine"),
        ]);
        setSaved(savedRes.data.saved);
        setHistory(historyRes.data.history);
        setReviews(reviewsRes.data.reviews);
      } catch (err) {
        // stat cards and sections fall back to empty states below
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const stats = [
    {
      label: "Saved Destinations",
      value: saved.length,
      delta: countRecent(saved),
      icon: Heart,
      color: "var(--chart-saved)",
      tint: "var(--chart-saved-tint)",
    },
    {
      label: "Recommendations",
      value: history.length,
      delta: countRecent(history),
      icon: Sparkles,
      color: "var(--chart-recommendations)",
      tint: "var(--chart-recommendations-tint)",
    },
    {
      label: "Reviews",
      value: reviews.length,
      delta: countRecent(reviews),
      icon: Star,
      color: "var(--chart-reviews)",
      tint: "var(--chart-reviews-tint)",
    },
  ];

  return (
    <div className="page-container animate-rise-in">
      <div className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-[0_1px_2px_rgba(20,40,31,0.06)] sm:p-10">
        <p className="text-primary-foreground/80">Welcome back,</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">
          {user?.name?.split(" ")[0] || "Traveler"}
        </h1>
        <p className="mt-3 max-w-xl text-primary-foreground/90">
          Here&apos;s a snapshot of your saved destinations, recommendations and reviews.
        </p>
      </div>

      {/* Stat cards */}
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card-surface p-6">
            <div className="flex items-center justify-between">
              <span
                className="flex size-12 shrink-0 items-center justify-center rounded-xl"
                style={{ color: stat.color, backgroundColor: stat.tint }}
              >
                <stat.icon size={22} />
              </span>
              {!loading && stat.delta > 0 && (
                <span
                  className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{ color: stat.color, backgroundColor: "var(--muted)" }}
                >
                  <TrendingUp size={12} />+{stat.delta} this week
                </span>
              )}
            </div>
            <p className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold text-foreground">
              {loading ? "—" : stat.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Activity chart */}
      <div className="mt-8">
        {loading ? (
          <div className="card-surface flex h-64 items-center justify-center text-sm text-muted-foreground">
            Loading activity…
          </div>
        ) : (
          <ActivityChart recommendations={history} reviews={reviews} saved={saved} />
        )}
      </div>

      {/* Quick Actions */}
      <section className="mt-14">
        <h2 className="mb-6 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
          Quick Actions
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="card-surface group flex flex-col gap-3 p-6"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-muted text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <action.icon size={20} />
              </span>
              <div>
                <p className="font-semibold text-foreground">{action.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{action.description}</p>
              </div>
              <span className="mt-auto flex items-center gap-1 text-sm font-medium text-secondary">
                Go <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Saved Destinations */}
      <section className="mt-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-lg bg-accent/10"
              style={{ color: "var(--chart-saved)" }}
            >
              <Heart size={18} />
            </span>
            Recent Saved Destinations
          </h2>
          <Link href="/saved" className="focus-ring rounded text-sm font-medium text-secondary hover:text-primary">
            View all
          </Link>
        </div>

        {loading ? (
          <CardGridSkeleton count={3} />
        ) : saved.length === 0 ? (
          <EmptyState icon={Heart} title="Nothing saved yet" description="Attractions you save will show up here." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saved.slice(0, 3).map((item) => (
              <AttractionCard key={item._id} attraction={item.attraction} initialSaved />
            ))}
          </div>
        )}
      </section>

      {/* Recent Recommendation History */}
      <section className="mt-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-lg"
              style={{ color: "var(--chart-recommendations)", backgroundColor: "var(--chart-recommendations-tint)" }}
            >
              <Sparkles size={18} />
            </span>
            Recent Recommendation History
          </h2>
          <Link href="/recommendation" className="focus-ring rounded text-sm font-medium text-secondary hover:text-primary">
            Get more
          </Link>
        </div>

        {loading ? null : history.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No recommendation history"
            description="Requests you make on the Recommendation page will appear here."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {history.slice(0, 3).map((entry) => (
              <div key={entry._id} className="card-surface flex items-center gap-4 p-5">
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full"
                  style={{ color: "var(--chart-recommendations)", backgroundColor: "var(--chart-recommendations-tint)" }}
                >
                  <Sparkles size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">
                    {entry.city} · {entry.category}
                    {entry.interest && ` · "${entry.interest}"`}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(entry.created_at).toLocaleDateString("en-NG", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {entry.resultSnapshot.length} match(es)
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Reviews */}
      <section className="mt-14">
        <h2 className="mb-6 flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
          <span
            className="flex size-9 items-center justify-center rounded-lg"
            style={{ color: "var(--chart-reviews)", backgroundColor: "var(--chart-reviews-tint)" }}
          >
            <Star size={18} />
          </span>
          Recent Reviews
        </h2>

        {loading ? null : reviews.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No reviews yet"
            description="Reviews you leave on attractions will appear here."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {reviews.slice(0, 3).map((review) => (
              <Link
                key={review._id}
                href={`/attractions/${review.attraction?._id}`}
                className="card-surface group flex items-center gap-4 p-5"
              >
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full"
                  style={{ color: "var(--chart-reviews)", backgroundColor: "var(--chart-reviews-tint)" }}
                >
                  <Star size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">{review.attraction?.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">{review.comment}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-accent-text">
                  <Star size={14} fill="currentColor" />
                  {review.rating}
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
