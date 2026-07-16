import Link from 'next/link'
import { Globe, Send, Rss } from 'lucide-react'
import { Logo } from '@/components/logo'

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/attractions', label: 'Attractions' },
      { href: '/events', label: 'Events' },
      { href: '/recommendation', label: 'Recommendations' },
      { href: '/saved', label: 'Saved Destinations' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#', label: 'About Us' },
      { href: '#', label: 'Careers' },
      { href: '#', label: 'Press' },
      { href: '#', label: 'Blog' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '#', label: 'Help Center' },
      { href: '#', label: 'Contact' },
      { href: '#', label: 'Privacy Policy' },
      { href: '#', label: 'Terms of Service' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Discover extraordinary attractions, unforgettable events, and
              personalized travel recommendations — all in one premium platform.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Globe, Send, Rss].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="Social media"
                >
                  <Icon className="size-4" />
                </Link>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold text-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} YouExplore. All rights reserved.</p>
          <p>Made for travelers, by travelers.</p>
        </div>
      </div>
    </footer>
  )
}
