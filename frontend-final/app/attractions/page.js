"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, MapPinOff } from "lucide-react";

import api from "@/lib/api";
import AttractionCard from "@/components/AttractionCard";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { CardGridSkeleton } from "@/components/LoadingState";

export default function AttractionsPage() {
  return (
    <Suspense fallback={<div className="page-container text-muted-foreground">Loading…</div>}>
      <AttractionsContent />
    </Suspense>
  );
}

function AttractionsContent() {
  const searchParams = useSearchParams();

  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");

  const loadAttractions = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/attractions");
      setAttractions(response.data.attractions);
    } catch (err) {
      setError("We couldn't load attractions right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttractions();
  }, []);

  const cities = useMemo(() => [...new Set(attractions.map((a) => a.city))].sort(), [attractions]);
  const categories = useMemo(
    () => [...new Set(attractions.map((a) => a.category))].sort(),
    [attractions],
  );

  const filtered = useMemo(() => {
    return attractions.filter((item) => {
      const matchesSearch = search
        ? item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.city.toLowerCase().includes(search.toLowerCase())
        : true;
      const matchesCity = city ? item.city.toLowerCase() === city.toLowerCase() : true;
      const matchesCategory = category
        ? item.category.toLowerCase() === category.toLowerCase()
        : true;

      return matchesSearch && matchesCity && matchesCategory;
    });
  }, [attractions, search, city, category]);

  const resetFilters = () => {
    setSearch("");
    setCity("");
    setCategory("");
  };

  return (
    <div className="page-container animate-rise-in">
      <span className="section-eyebrow">Nigeria, city by city</span>
      <h1 className="section-title mt-4">Explore Attractions</h1>
      <p className="section-subtitle">
        Browse tourist attractions across Nigeria — filter by city or category.
      </p>

      <div className="card-surface mt-10 grid gap-4 p-5 md:grid-cols-3">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search attractions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-11"
          />
        </div>

        <select value={city} onChange={(e) => setCity(e.target.value)} className="input-field">
          <option value="">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input-field"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {loading ? (
            "Loading…"
          ) : (
            <>
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
              {attractions.length} attraction{attractions.length === 1 ? "" : "s"}
            </>
          )}
        </p>
        {(search || city || category) && (
          <button
            onClick={resetFilters}
            className="focus-ring rounded text-sm font-medium text-secondary transition-colors hover:text-primary"
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="mt-6">
        {error ? (
          <ErrorState message={error} onRetry={loadAttractions} />
        ) : loading ? (
          <CardGridSkeleton count={9} />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={MapPinOff}
            title="No attractions found"
            description="Try adjusting your search, city or category filters."
            action={
              <button onClick={resetFilters} className="btn-secondary">
                Reset filters
              </button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((attraction) => (
              <AttractionCard key={attraction._id} attraction={attraction} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
