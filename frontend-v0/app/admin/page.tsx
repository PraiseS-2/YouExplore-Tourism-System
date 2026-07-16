'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  DollarSign,
  LayoutDashboard,
  MapPinned,
  Plus,
  Search,
  Settings,
  Ticket,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Logo } from '@/components/logo'
import { StatisticsCard } from '@/components/statistics-card'
import { Action } from '@/components/ui/action'
import { Input } from '@/components/ui/field'
import api from "@/lib/api";
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Attractions', icon: MapPinned, active: false },
  { label: 'Events', icon: CalendarDays, active: false },
  { label: 'Bookings', icon: Ticket, active: false },
  { label: 'Users', icon: Users, active: false },
  { label: 'Settings', icon: Settings, active: false },
]

const recentBookings = [
  { id: 'B-1042', user: 'Sofia Lindgren', item: 'Emerald Coast Beach', amount: 90, status: 'Confirmed' },
  { id: 'B-1041', user: 'James Park', item: 'Rainforest Waterfall Trek', amount: 120, status: 'Pending' },
  { id: 'B-1040', user: 'Amara Kone', item: 'Ancient Sunrise Temple', amount: 60, status: 'Confirmed' },
  { id: 'B-1039', user: 'Diego Ramos', item: 'Old Town Evening Walk', amount: 50, status: 'Cancelled' },
]

const statusStyles: Record<string, string> = {
  Confirmed: 'bg-secondary/10 text-secondary',
  Pending: 'bg-accent/15 text-accent-foreground',
  Cancelled: 'bg-destructive/10 text-destructive',
}

export default function AdminDashboardPage() {
  const [active, setActive] = useState('Dashboard')

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center border-b border-border px-6">
          <Logo />
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(item.label)}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                active === item.label
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <item.icon className="size-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground">
              AR
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Admin</p>
              <p className="text-xs text-muted-foreground">Super admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <header className="flex h-16 items-center justify-between gap-4 border-b border-border bg-card px-4 sm:px-6">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="relative hidden max-w-md flex-1 lg:block">
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search…" className="pl-11" />
          </div>
          <Action size="sm">
            <Plus /> Add listing
          </Action>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Dashboard overview
            </h1>
            <p className="text-sm text-muted-foreground">
              Welcome back — here&apos;s what&apos;s happening across YouExplore today.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatisticsCard
              label="Total revenue"
              value="$48.2k"
              icon={DollarSign}
              trend="+12.5% this month"
            />
            <StatisticsCard
              label="Total bookings"
              value="1,284"
              icon={Ticket}
              trend="+8.1% this month"
            />
            <StatisticsCard
              label="Active users"
              value="9,540"
              icon={Users}
              trend="+3.2% this month"
            />
            <StatisticsCard
              label="Listings"
              value={String(attractions.length + events.length)}
              icon={MapPinned}
              trend="+4 new this week"
            />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            {/* Recent bookings */}
            <div className="xl:col-span-2">
              <div className="rounded-2xl border border-border bg-card shadow-sm">
                <div className="flex items-center justify-between border-b border-border p-5">
                  <h2 className="font-display text-lg font-bold text-foreground">
                    Recent bookings
                  </h2>
                  <button className="flex items-center gap-1 text-sm font-medium text-secondary hover:text-primary">
                    View all <ArrowUpRight className="size-4" />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-xs uppercase tracking-wide text-muted-foreground">
                        <th className="px-5 py-3 font-medium">Booking</th>
                        <th className="px-5 py-3 font-medium">Customer</th>
                        <th className="px-5 py-3 font-medium">Experience</th>
                        <th className="px-5 py-3 font-medium">Amount</th>
                        <th className="px-5 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((b) => (
                        <tr
                          key={b.id}
                          className="border-t border-border text-foreground"
                        >
                          <td className="px-5 py-3 font-medium">{b.id}</td>
                          <td className="px-5 py-3 text-muted-foreground">
                            {b.user}
                          </td>
                          <td className="px-5 py-3 text-muted-foreground">
                            {b.item}
                          </td>
                          <td className="px-5 py-3 font-semibold">${b.amount}</td>
                          <td className="px-5 py-3">
                            <span
                              className={cn(
                                'rounded-full px-3 py-1 text-xs font-medium',
                                statusStyles[b.status],
                              )}
                            >
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Top attractions */}
            <div className="rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border p-5">
                <h2 className="font-display text-lg font-bold text-foreground">
                  Top attractions
                </h2>
                <TrendingUp className="size-5 text-secondary" />
              </div>
              <ul className="flex flex-col divide-y divide-border">
                {attractions.slice(0, 4).map((a, i) => (
                  <li key={a.id} className="flex items-center gap-3 p-4">
                    <span className="w-4 text-sm font-bold text-muted-foreground">
                      {i + 1}
                    </span>
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={a.image || '/placeholder.svg'}
                        alt={a.name}
                        fill
                        className="object-cover"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {a.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {a.location}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {a.reviews}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
