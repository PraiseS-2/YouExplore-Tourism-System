import Image from "next/image";
import Link from "next/link";
import { Quote, ShieldCheck, MapPinned } from "lucide-react";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="flex min-h-[calc(100vh-4.5rem)]">
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:px-20">
        <div className="animate-rise-in mx-auto w-full max-w-md">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-primary"
          >
            YouExplore
          </Link>
          <div className="mt-10">
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2.5 text-muted-foreground">{subtitle}</p>
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </div>

      <div className="relative hidden lg:block lg:w-1/2">
        <Image
          src="/images/attractions/lekki-conservation-centre.jpg"
          alt="Lekki Conservation Centre canopy walkway"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-l from-primary/40 via-transparent to-transparent" />

        <div className="absolute left-12 right-12 top-12 flex flex-wrap gap-3">
          <span className="flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-xs font-medium text-primary-foreground backdrop-blur-sm">
            <ShieldCheck size={14} className="text-accent" /> Verified attractions
          </span>
          <span className="flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-xs font-medium text-primary-foreground backdrop-blur-sm">
            <MapPinned size={14} className="text-accent" /> 13+ Nigerian cities
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-12">
          <Quote className="size-10 text-accent" />
          <p className="mt-4 max-w-md text-balance font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug text-primary-foreground">
            From Lagos beaches to Calabar Carnival — YouExplore matches you
            with the Nigeria you haven&apos;t discovered yet.
          </p>
        </div>
      </div>
    </div>
  );
}
