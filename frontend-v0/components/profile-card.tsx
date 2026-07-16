import { Mail, MapPin } from 'lucide-react'
import { ActionLink } from '@/components/ui/action'
import type { UserProfile } from '@/lib/types'

export function ProfileCard({ user }: { user: UserProfile }) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="h-24 bg-primary" />
      <div className="flex flex-col items-center px-6 pb-6 text-center">
        <span className="-mt-12 flex size-24 items-center justify-center rounded-full border-4 border-card bg-secondary font-display text-2xl font-bold text-secondary-foreground">
          {initials}
        </span>
        <h2 className="mt-3 font-display text-xl font-bold text-foreground">
          {user.name}
        </h2>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Mail className="size-3.5" /> {user.email}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-3.5" /> Member since {user.memberSince}
        </p>

        <div className="mt-5 grid w-full grid-cols-3 gap-2 rounded-xl bg-muted/60 p-3">
          <Stat label="Trips" value={user.trips} />
          <Stat label="Saved" value={user.saved} />
          <Stat label="Reviews" value={user.reviews} />
        </div>

        <ActionLink href="/profile" variant="outline" size="md" className="mt-5 w-full">
          Edit profile
        </ActionLink>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="font-display text-lg font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
