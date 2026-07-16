'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Action } from '@/components/ui/action'
import { Field, Input, Select } from '@/components/ui/field'
import { cn } from '@/lib/utils'

export function BookingPanel({ price }: { price: number }) {
  const [guests, setGuests] = useState('2')
  const [saved, setSaved] = useState(false)

  const total = price * Number(guests)

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-2xl font-bold text-foreground">
          ${price}
          <span className="text-sm font-normal text-muted-foreground"> / person</span>
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <Field label="Date" htmlFor="booking-date">
          <Input id="booking-date" type="date" />
        </Field>
        <Field label="Guests" htmlFor="booking-guests">
          <Select
            id="booking-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="text-sm text-muted-foreground">
          ${price} × {guests} guests
        </span>
        <span className="font-display text-lg font-bold text-foreground">
          ${total}
        </span>
      </div>

      <Action size="lg" className="mt-5 w-full">
        Book now
      </Action>
      <Action
        variant="outline"
        size="lg"
        className="mt-2 w-full"
        onClick={() => setSaved((v) => !v)}
      >
        <Heart className={cn('size-5', saved && 'fill-accent text-accent')} />
        {saved ? 'Saved' : 'Save for later'}
      </Action>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        You won&apos;t be charged yet
      </p>
    </div>
  )
}
