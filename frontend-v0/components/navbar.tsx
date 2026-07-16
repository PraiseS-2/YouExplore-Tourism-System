'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Heart, Menu, User, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Action, ActionLink } from '@/components/ui/action'
import { cn } from '@/lib/utils'

const links = [
  { href: '/attractions', label: 'Attractions' },
  { href: '/events', label: 'Events' },
  { href: '/recommendation', label: 'Recommendations' },
  { href: '/saved', label: 'Saved' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-muted text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ActionLink href="/saved" variant="ghost" size="icon" aria-label="Saved destinations">
            <Heart />
          </ActionLink>
          <ActionLink href="/login" variant="outline" size="sm">
            Log in
          </ActionLink>
          <ActionLink href="/register" variant="primary" size="sm">
            Sign up
          </ActionLink>
        </div>

        <Action
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </Action>
      </div>

      {open ? (
        <div className="border-t border-border bg-card md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <ActionLink href="/profile" variant="outline" size="md" onClick={() => setOpen(false)}>
                <User /> Profile
              </ActionLink>
              <ActionLink href="/register" variant="primary" size="md" onClick={() => setOpen(false)}>
                Sign up
              </ActionLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
