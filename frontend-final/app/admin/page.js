"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPinned, CalendarDays, Users, ArrowRight, ShieldCheck } from "lucide-react";

import api from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

const cards = [
  { href: "/admin/attractions", label: "Attractions", icon: MapPinned, key: "attractions" },
  { href: "/admin/events", label: "Events", icon: CalendarDays, key: "events" },
  { href: "/admin/users", label: "Users", icon: Users, key: "users" },
];

function AdminDashboardContent() {
  const [counts, setCounts] = useState({ attractions: null, events: null, users: null });

  useEffect(() => {
    const load = async () => {
      try {
        const [attractionsRes, eventsRes, usersRes] = await Promise.all([
          api.get("/attractions"),
          api.get("/events"),
          api.get("/auth/users"),
        ]);
        setCounts({
          attractions: attractionsRes.data.count,
          events: eventsRes.data.count,
          users: usersRes.data.count,
        });
      } catch (err) {
        // stat cards fall back to "—" below
      }
    };

    load();
  }, []);

  return (
    <div className="page-container animate-rise-in">
      <span className="section-eyebrow">
        <ShieldCheck size={13} /> Admin area
      </span>
      <h1 className="section-title mt-4">Admin Dashboard</h1>
      <p className="section-subtitle">Manage attractions, events and users.</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.key} href={card.href} className="card-surface group flex flex-col gap-4 p-8">
            <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
              <card.icon size={22} />
            </span>
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-foreground">
                {counts[card.key] ?? (
                  <span className="inline-block h-8 w-12 animate-pulse rounded-lg bg-muted align-middle" />
                )}
              </p>
              <p className="text-muted-foreground">{card.label}</p>
            </div>
            <span className="flex items-center gap-1 text-sm font-medium text-secondary">
              Manage {card.label.toLowerCase()} <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
