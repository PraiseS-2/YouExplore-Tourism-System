import Link from "next/link";

export default function CategoryCard({ icon: Icon, label }) {
  return (
    <Link
      href={`/attractions?category=${encodeURIComponent(label)}`}
      className="card-surface group flex shrink-0 snap-start flex-col items-center gap-4 px-5 py-9 text-center"
    >
      <span className="flex size-16 items-center justify-center rounded-full bg-muted text-primary ring-1 ring-inset ring-border transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary group-hover:shadow-[0_8px_20px_-6px_rgba(27,67,50,0.45)]">
        <Icon size={26} strokeWidth={1.75} />
      </span>
      <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
        {label}
      </span>
    </Link>
  );
}
