"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HeartOff } from "lucide-react";

import api from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import AttractionCard from "@/components/AttractionCard";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { CardGridSkeleton } from "@/components/LoadingState";

function SavedDestinationsContent() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/saved-destinations");
      setSaved(response.data.saved);
    } catch (err) {
      setError("We couldn't load your saved destinations right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const removeFromList = (attractionId) => {
    setSaved((prev) => prev.filter((item) => item.attraction?._id !== attractionId));
  };

  return (
    <div className="page-container animate-rise-in">
      <span className="section-eyebrow">Your wishlist</span>
      <h1 className="section-title mt-4">Saved Destinations</h1>
      <p className="section-subtitle">
        {loading ? (
          "Loading…"
        ) : (
          <>
            You have saved <span className="font-semibold text-foreground">{saved.length}</span>{" "}
            destination{saved.length === 1 ? "" : "s"}.
          </>
        )}
      </p>

      <div className="mt-10">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : loading ? (
          <CardGridSkeleton count={3} />
        ) : saved.length === 0 ? (
          <EmptyState
            icon={HeartOff}
            title="No saved destinations"
            description="Save your favourite attractions to access them later."
            action={
              <Link href="/attractions" className="btn-primary">
                Explore Attractions
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((item) => (
              <AttractionCard
                key={item._id}
                attraction={item.attraction}
                initialSaved
                onToggleSave={(isSaved) => !isSaved && removeFromList(item.attraction._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SavedDestinationsPage() {
  return (
    <ProtectedRoute>
      <SavedDestinationsContent />
    </ProtectedRoute>
  );
}
