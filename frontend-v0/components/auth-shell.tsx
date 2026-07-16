import Image from 'next/image'
import type { ReactNode } from 'react'
import { Quote } from 'lucide-react'
import { Logo } from '@/components/logo'

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* Form side */}
      <div className="flex w-full flex-col justify-center px-6 py-10 sm:px-12 lg:w-1/2 lg:px-20">
        <div className="mx-auto w-full max-w-md">
          <Logo />
          <div className="mt-10">
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-2 text-muted-foreground">{subtitle}</p>
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </div>

      {/* Image side */}
      <div className="relative hidden lg:block lg:w-1/2">
        <Image
          src="/images/attraction-beach.png"
          alt="Turquoise tropical beach with palm trees"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-12">
          <Quote className="size-10 text-accent" />
          <p className="mt-4 max-w-md text-balance font-display text-2xl font-semibold leading-snug text-primary-foreground">
            YouExplore made planning our trip effortless. Every recommendation
            felt like it was made just for us.
          </p>
          <p className="mt-4 text-sm text-primary-foreground/90">
            Maya T. — Explored 14 destinations
          </p>
        </div>
      </div>
    </div>
  )
}
