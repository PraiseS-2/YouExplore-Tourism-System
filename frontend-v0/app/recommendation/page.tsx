'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import {
  Compass,
  Landmark,
  Moon,
  Mountain,
  Palmtree,
  Sparkles,
  Utensils,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { SiteShell } from '@/components/site-shell'
import { Action } from '@/components/ui/action'
import { cn } from '@/lib/utils'

const interests: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'beaches', label: 'Beaches', icon: Palmtree },
  { id: 'nature', label: 'Nature', icon: Mountain },
  { id: 'culture', label: 'Culture', icon: Landmark },
  { id: 'food', label: 'Food', icon: Utensils },
  { id: 'adventure', label: 'Adventure', icon: Compass },
  { id: 'nightlife', label: 'Nightlife', icon: Moon },
]

const budgets = ['Budget', 'Moderate', 'Premium', 'Luxury']
const paces = ['Relaxed', 'Balanced', 'Packed']

export default function RecommendationPage() {
  const router = useRouter()
  const [selected, setSelected] = useState<string[]>(['beaches'])
  const [budget, setBudget] = useState('Moderate')
  const [pace, setPace] = useState('Balanced')
  const [loading, setLoading] = useState(false)

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    )
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Wire to backend later:
    // await api.post('/recommendations', { interests: selected, budget, pace })
    const params = new URLSearchParams({
      interests: selected.join(','),
      budget,
      pace,
    })
    router.push(`/recommendation/results?${params.toString()}`)
  }

  return (
    <SiteShell>
      <section className="bg-primary">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-card/15 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur">
            <Sparkles className="size-4" /> Personalized for you
          </span>
          <h1 className="mt-4 text-balance font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
            Let&apos;s find your perfect destination
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-primary-foreground/90">
            Tell us a little about how you like to travel and we&apos;ll match
            you with experiences you&apos;ll love.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-10 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10"
        >
          {/* Interests */}
          <fieldset>
            <legend className="font-display text-lg font-bold text-foreground">
              What are you into?
            </legend>
            <p className="mt-1 text-sm text-muted-foreground">
              Select all that apply.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {interests.map((interest) => {
                const active = selected.includes(interest.id)
                return (
                  <button
                    key={interest.id}
                    type="button"
                    onClick={() => toggle(interest.id)}
                    className={cn(
                      'flex flex-col items-center gap-2 rounded-2xl border p-5 text-sm font-medium transition-all',
                      active
                        ? 'border-primary bg-muted text-primary'
                        : 'border-border bg-card text-foreground hover:bg-muted',
                    )}
                  >
                    <interest.icon className="size-6" />
                    {interest.label}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {/* Budget */}
          <fieldset>
            <legend className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <Wallet className="size-5 text-secondary" /> What&apos;s your budget?
            </legend>
            <div className="mt-4 flex flex-wrap gap-3">
              {budgets.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(b)}
                  className={cn(
                    'rounded-full border px-5 py-2.5 text-sm font-medium transition-colors',
                    budget === b
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:bg-muted',
                  )}
                >
                  {b}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Pace */}
          <fieldset>
            <legend className="font-display text-lg font-bold text-foreground">
              How do you like to travel?
            </legend>
            <div className="mt-4 flex flex-wrap gap-3">
              {paces.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPace(p)}
                  className={cn(
                    'rounded-full border px-5 py-2.5 text-sm font-medium transition-colors',
                    pace === p
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:bg-muted',
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </fieldset>

          <Action
            type="submit"
            size="lg"
            disabled={selected.length === 0 || loading}
            className="w-full"
          >
            <Sparkles />
            {loading ? 'Finding matches…' : 'Get my recommendations'}
          </Action>
        </form>
      </section>
    </SiteShell>
  )
}
