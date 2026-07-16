import Link from "next/link";
import Image from "next/image";
import { MapPin, ImageOff, ArrowUpRight } from "lucide-react";

const statusStyles = {
  Upcoming: "bg-accent text-accent-foreground",
  Ongoing: "bg-secondary text-secondary-foreground",
  Completed: "bg-muted text-muted-foreground",
};

export default function EventCard({ event }) {
  const dateObj = new Date(event.date);
  const day = dateObj.toLocaleDateString("en-NG", { day: "numeric" });
  const month = dateObj.toLocaleDateString("en-NG", { month: "short" });

  return (
    <Link
      href={`/events/${event._id}`}
      className="focus-ring group block h-full rounded-3xl"
    >
      <article className="card-surface flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {event.image ? (
            <Image
              src={event.image}
              alt={event.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageOff size={32} strokeWidth={1.5} />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

          <div className="absolute left-3 top-3 flex w-14 flex-col items-center rounded-2xl bg-card/95 py-2 shadow-sm backdrop-blur">
            <span className="font-[family-name:var(--font-display)] text-xl font-bold leading-none text-primary">
              {day}
            </span>
            <span className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {month}
            </span>
          </div>

          <span
            className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
              statusStyles[event.status] || statusStyles.Completed
            }`}
          >
            {event.status}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-5">
          <h3 className="line-clamp-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-secondary">
            {event.title}
          </h3>

          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={14} className="shrink-0" /> {event.location}
          </p>

          <div className="mt-auto flex items-center justify-between pt-3">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              View event
            </span>
            <span className="flex size-8 items-center justify-center rounded-full bg-muted text-primary transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
