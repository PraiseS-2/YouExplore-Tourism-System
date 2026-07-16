'use client'

import { useState } from 'react'
import { Heart, MapPin, Star, Ticket } from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { ProfileCard } from '@/components/profile-card'
import { StatisticsCard } from '@/components/statistics-card'
import { AttractionCard } from '@/components/attraction-card'
import { Action } from '@/components/ui/action'
import { Field, Input, Textarea } from '@/components/ui/field'
import { currentUser, savedDestinations } from '@/lib/sample-data'
import { cn } from '@/lib/utils'

const tabs = ['Overview', 'Saved', 'Settings'] as const
type Tab = (typeof tabs)[number]

export default function ProfilePage() {
  const [tab, setTab] = useState<Tab>('Overview')

  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          My account
        </h1>
        <p className="mt-2 text-muted-foreground">
          Manage your profile, trips, and preferences.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ProfileCard user={currentUser} />
          </div>

          {/* Main */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-1 rounded-full border border-border bg-card p-1">
              {tabs.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={cn(
                    'flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    tab === t
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-6">
              {tab === 'Overview' ? (
                <div className="flex flex-col gap-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <StatisticsCard
                      label="Trips taken"
                      value={String(currentUser.trips)}
                      icon={Ticket}
                    />
                    <StatisticsCard
                      label="Saved places"
                      value={String(currentUser.saved)}
                      icon={Heart}
                    />
                    <StatisticsCard
                      label="Reviews written"
                      value={String(currentUser.reviews)}
                      icon={Star}
                    />
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">
                      Recent activity
                    </h2>
                    <ul className="mt-4 flex flex-col gap-3">
                      {[
                        {
                          icon: Heart,
                          text: 'Saved Emerald Coast Beach to your wishlist',
                          time: '2 days ago',
                        },
                        {
                          icon: Star,
                          text: 'Reviewed Ancient Sunrise Temple',
                          time: '1 week ago',
                        },
                        {
                          icon: MapPin,
                          text: 'Booked Rainforest Waterfall Trek',
                          time: '2 weeks ago',
                        },
                      ].map((item, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
                        >
                          <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-secondary">
                            <item.icon className="size-5" />
                          </span>
                          <div className="flex-1">
                            <p className="text-sm text-foreground">{item.text}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.time}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}

              {tab === 'Saved' ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {savedDestinations.map((a) => (
                    <AttractionCard key={a.id} attraction={a} saved />
                  ))}
                </div>
              ) : null}

              {tab === 'Settings' ? (
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6"
                >
                  <h2 className="font-display text-lg font-bold text-foreground">
                    Account settings
                  </h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="p-name">
                      <Input id="p-name" defaultValue={currentUser.name} />
                    </Field>
                    <Field label="Email" htmlFor="p-email">
                      <Input
                        id="p-email"
                        type="email"
                        defaultValue={currentUser.email}
                      />
                    </Field>
                  </div>
                  <Field label="Location" htmlFor="p-location">
                    <Input id="p-location" placeholder="City, Country" />
                  </Field>
                  <Field label="Bio" htmlFor="p-bio">
                    <Textarea
                      id="p-bio"
                      placeholder="Tell other travelers a little about yourself"
                    />
                  </Field>
                  <div className="flex justify-end gap-3">
                    <Action variant="outline" type="button">
                      Cancel
                    </Action>
                    <Action type="submit">Save changes</Action>
                  </div>
                </form>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  )
}
