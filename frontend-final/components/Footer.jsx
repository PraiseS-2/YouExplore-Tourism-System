"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, MapPinned, CalendarDays, Compass, LayoutGrid, User, LogOut } from "lucide-react";

import { useAuth } from "@/context/AuthContext";

const exploreLinks = [
  { href: "/attractions", label: "Attractions", icon: MapPinned },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/recommendation", label: "Recommendations", icon: Compass },
];

// Must match real attraction city values exactly — these link straight to a
// pre-filtered attractions list, so a name with zero matches is a dead end.
const popularCities = ["Lagos", "Abuja", "Calabar", "Port Harcourt", "Kano", "Jos"];

export default function Footer() {
  const { isAuthenticated, logout } = useAuth();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-secondary/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="focus-ring-inverted flex w-fit items-center gap-2.5 rounded">
              <Image src="/logo-icon.svg" alt="" width={30} height={30} />
              <span className="font-[family-name:var(--font-display)] text-lg font-bold text-primary-foreground">
                YouExplore
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              Discover Nigeria&apos;s finest attractions, events and festivals — with
              recommendations tailored to your city, interests and travel style.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
              Explore
            </h3>
            <ul className="mt-5 flex flex-col gap-3.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="focus-ring-inverted group flex items-center gap-2 rounded text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
                  >
                    <link.icon size={14} className="text-accent" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
              Popular Cities
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5">
              {popularCities.map((city) => (
                <li key={city}>
                  <Link
                    href={`/attractions?city=${encodeURIComponent(city)}`}
                    className="focus-ring-inverted rounded text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8">
          {isAuthenticated ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
                Account
              </span>
              <Link
                href="/dashboard"
                className="focus-ring-inverted flex items-center gap-1.5 rounded text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
              >
                <LayoutGrid size={14} /> Dashboard
              </Link>
              <Link
                href="/profile"
                className="focus-ring-inverted flex items-center gap-1.5 rounded text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
              >
                <User size={14} /> Profile
              </Link>
              <button
                onClick={logout}
                className="focus-ring-inverted flex items-center gap-1.5 rounded text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
                Account
              </span>
              <Link
                href="/login"
                className="focus-ring-inverted rounded text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="focus-ring-inverted rounded text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-6 text-sm text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} YouExplore. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Made for Nigerian travelers.</p>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="focus-ring-inverted flex size-9 items-center justify-center rounded-full border border-primary-foreground/15 text-primary-foreground/75 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary-foreground/40 hover:text-primary-foreground"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
