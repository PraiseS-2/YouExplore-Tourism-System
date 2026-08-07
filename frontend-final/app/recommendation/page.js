"use client";

import { useEffect, useMemo, useState } from "react";
import { Sparkles, MapPin, Compass, Search, Loader2 } from "lucide-react";

import api from "@/lib/api";
import RecommendationResultCard from "@/components/RecommendationResultCard";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";

export default function RecommendationPage() {
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [interest, setInterest] = useState("");
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // City/category options are derived from real attraction data (rather than
  // a hardcoded list) so every option in these dropdowns is guaranteed to
  // actually match something — a stale hardcoded list previously offered
  // cities/categories with zero attractions, which always returned empty.
  const [allAttractions, setAllAttractions] = useState([]);

  useEffect(() => {
    api
      .get("/attractions")
      .then((res) => setAllAttractions(res.data.attractions || []))
      .catch(() => {
        // Non-fatal — the dropdowns just stay empty until the user retries.
      });
  }, []);

  const CITIES = useMemo(
    () => [...new Set(allAttractions.map((a) => a.city))].sort(),
    [allAttractions],
  );
  const CATEGORIES = useMemo(
    () => [...new Set(allAttractions.map((a) => a.category))].sort(),
    [allAttractions],
  );

  const getRecommendations = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await api.post("/recommendation", { city, category, interest });
      setRecommendations(response.data.recommendations);
    } catch (err) {
      setError("We couldn't generate recommendations right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container animate-rise-in">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-muted text-primary">
          <Sparkles size={26} />
        </span>
        <h1 className="section-title mt-5">Find Your Perfect Trip</h1>
        <p className="section-subtitle">
          Tell us your preferred city, category and interest — our rule-based engine
          matches you with the best attractions and their upcoming events.
        </p>
      </div>

      <form
        onSubmit={getRecommendations}
        className="mx-auto mt-10 max-w-3xl rounded-3xl border border-border bg-card p-8 shadow-[0_1px_2px_rgba(20,40,31,0.06)]"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="city">
              <MapPin size={14} className="mr-1 inline" /> Preferred City
            </label>
            <select id="city" value={city} onChange={(e) => setCity(e.target.value)} className="input-field" required>
              <option value="">Select a city</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="category">
              <Compass size={14} className="mr-1 inline" /> Preferred Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field"
              required
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="interest">
            Interest <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <div className="relative">
            <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              id="interest"
              type="text"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              placeholder="e.g. canopy walk, waterfall, art gallery…"
              className="input-field pl-11"
            />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Matching this word in an attraction&apos;s name or description adds to its score.
          </p>
        </div>

        <button type="submit" disabled={loading} className="btn-primary mt-8 w-full">
          {loading && <Loader2 size={16} className="mr-2 animate-spin" />}
          {loading ? "Finding matches…" : "Get Recommendations"}
        </button>
      </form>

      <div className="mx-auto mt-14 max-w-6xl">
        {error ? (
          <ErrorState message={error} />
        ) : !hasSearched ? null : !loading && recommendations?.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No matches found"
            description="Try a different city or category combination."
          />
        ) : recommendations?.length > 0 ? (
          <>
            <p className="mb-8 text-sm font-medium text-muted-foreground">
              {recommendations.length} attraction{recommendations.length === 1 ? "" : "s"} matched,
              sorted by score
            </p>
            <div className="grid gap-x-8 gap-y-14 pt-6 sm:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((item) => (
                <RecommendationResultCard key={item.attraction._id} result={item} />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
