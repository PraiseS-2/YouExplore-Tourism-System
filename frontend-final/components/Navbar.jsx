"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  X,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  ChevronDown,
  User,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const links = [
  { href: "/attractions", label: "Attractions" },
  { href: "/events", label: "Events" },
  { href: "/recommendation", label: "Recommendations" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onEscape = (e) => e.key === "Escape" && setMenuOpen(false);

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    setMobileOpen(false);
    router.push("/");
  };

  const initial = user?.name?.trim()?.[0]?.toUpperCase() || "U";
  const firstName = user?.name?.split(" ")[0] || "Account";

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: "/profile", label: "Profile", icon: User },
    { href: "/saved", label: "Saved Destinations", icon: Heart },
    ...(isAdmin ? [{ href: "/admin", label: "Admin Dashboard", icon: ShieldCheck }] : []),
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? "border-b border-border/80 bg-card/75 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-card/40 backdrop-blur-md"
      }`}
    >
      <div className="relative mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/logo-icon.svg" alt="" width={34} height={34} priority />
          <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-primary">
            YouExplore
          </span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center justify-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="focus-ring group relative flex flex-col items-center rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200"
              >
                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {link.label}
                </span>
                <span
                  className={`absolute inset-0 -z-0 rounded-full bg-muted transition-opacity duration-200 ${
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                />
                <span
                  className={`absolute -bottom-0.5 h-1 w-1 rounded-full bg-accent transition-all duration-300 ${
                    active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          <Link
            href="/saved"
            aria-label="Saved destinations"
            className="focus-ring flex size-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted hover:text-primary"
          >
            <Heart size={18} />
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              className="focus-ring flex size-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted hover:text-primary"
              aria-label="Admin dashboard"
            >
              <LayoutDashboard size={18} />
            </Link>
          )}

          {isAuthenticated ? (
            <div className="relative ml-1" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-haspopup="true"
                className={`focus-ring flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 transition-all duration-200 ${
                  menuOpen ? "bg-muted" : "hover:bg-muted"
                }`}
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {initial}
                </span>
                <span className="text-sm font-medium text-foreground">{firstName}</span>
                <ChevronDown
                  size={15}
                  className={`text-muted-foreground transition-transform duration-300 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute right-0 top-full mt-2 w-64 origin-top-right rounded-2xl border border-border bg-card p-2 shadow-[0_20px_40px_-12px_rgba(20,40,31,0.2)] transition-all duration-200 ease-out ${
                  menuOpen
                    ? "translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                }`}
              >
                <div className="px-3 py-2.5">
                  <p className="truncate text-sm font-semibold text-foreground">{user?.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <div className="my-1 h-px bg-border" />
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <item.icon size={16} className="text-muted-foreground" />
                    {item.label}
                  </Link>
                ))}
                <div className="my-1 h-px bg-border" />
                <button
                  onClick={handleLogout}
                  className="focus-ring flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="ml-1 flex items-center gap-2">
              <Link href="/login" className="btn-secondary px-4 py-2.5 text-sm">
                Log in
              </Link>
              <Link href="/register" className="btn-primary px-4 py-2.5 text-sm">
                Sign up
              </Link>
            </div>
          )}
        </div>

        <button
          className="focus-ring flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="relative flex size-5 items-center justify-center">
            <Menu
              size={20}
              className={`absolute transition-all duration-300 ${
                mobileOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
              }`}
            />
            <X
              size={20}
              className={`absolute transition-all duration-300 ${
                mobileOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-border bg-card/95 backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
          mobileOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
          {isAuthenticated && (
            <div className="mb-2 flex items-center gap-3 rounded-xl bg-muted px-3 py-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{user?.name}</p>
                <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          )}

          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`focus-ring rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  active ? "bg-muted text-primary" : "text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {isAuthenticated &&
            menuItems.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`focus-ring flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active ? "bg-muted text-primary" : "text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon size={16} className="text-muted-foreground" />
                  {item.label}
                </Link>
              );
            })}

          <div className="mt-3 flex flex-col gap-2">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="btn-primary">
                <LogOut size={16} className="mr-1.5" />
                Logout
              </button>
            ) : (
              <>
                <Link href="/login" className="btn-secondary">
                  Log in
                </Link>
                <Link href="/register" className="btn-primary">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
