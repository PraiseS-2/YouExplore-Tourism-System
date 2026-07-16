"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Compass, Heart, Sparkles, ShieldCheck } from "lucide-react";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import AttractionCard from "@/components/AttractionCard";
import EmptyState from "@/components/EmptyState";

function ProfileContent() {
  const { user } = useAuth();

  const [saved, setSaved] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [savedRes, historyRes] = await Promise.all([
          api.get("/saved-destinations"),
          api.get("/recommendation/history"),
        ]);
        setSaved(savedRes.data.saved);
        setHistory(historyRes.data.history);
      } catch (err) {
        // profile still renders with account info even if these fail
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const initial = user?.name?.trim()?.[0]?.toUpperCase() || "U";

  return (
    <div className="page-container animate-rise-in">
      <div className="card-surface flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-primary font-[family-name:var(--font-display)] text-2xl font-bold text-primary-foreground">
            {initial}
          </span>
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
              {user?.name}
            </h1>
            <p className="text-muted-foreground">{user?.email}</p>
            {user?.role === "admin" && (
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-text">
                <ShieldCheck size={12} /> Admin
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-8 sm:border-l sm:border-border sm:pl-8">
          <div>
            <p className="text-2xl font-bold text-foreground">{saved.length}</p>
            <p className="text-sm text-muted-foreground">Saved</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{history.length}</p>
            <p className="text-sm text-muted-foreground">Recommendations</p>
          </div>
        </div>
      </div>

      {(user?.preferred_city || user?.preferred_category) && (
        <div className="mt-6 flex flex-wrap gap-4">
          {user?.preferred_city && (
            <span className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-foreground">
              <MapPin size={14} /> {user.preferred_city}
            </span>
          )}
          {user?.preferred_category && (
            <span className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-foreground">
              <Compass size={14} /> {user.preferred_category}
            </span>
          )}
        </div>
      )}

      <section className="mt-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
            <Heart size={20} className="mr-2 inline text-primary" /> Saved Destinations
          </h2>
          <Link href="/saved" className="focus-ring rounded text-sm font-medium text-secondary hover:text-primary">
            View all
          </Link>
        </div>

        {!loading && saved.length === 0 ? (
          <EmptyState icon={Heart} title="Nothing saved yet" description="Attractions you save will show up here." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saved.slice(0, 3).map((item) => (
              <AttractionCard key={item._id} attraction={item.attraction} initialSaved />
            ))}
          </div>
        )}
      </section>

      <section className="mt-14">
        <h2 className="mb-6 font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
          <Sparkles size={20} className="mr-2 inline text-primary" /> Recent Recommendations
        </h2>

        {!loading && history.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No recommendation history"
            description="Requests you make on the Recommendation page will appear here."
            action={
              <Link href="/recommendation" className="btn-primary">
                Get Recommendations
              </Link>
            }
          />
        ) : (
          <div className="flex flex-col gap-4">
            {history.map((entry) => (
              <div key={entry._id} className="card-surface flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-medium text-foreground">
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
                <span className="text-sm font-medium text-muted-foreground">
                  {entry.resultSnapshot.length} match(es)
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}
