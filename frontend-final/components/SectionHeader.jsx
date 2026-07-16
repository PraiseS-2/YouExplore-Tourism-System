export default function SectionHeader({ eyebrow, title, subtitle, action }) {
  return (
    <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
      <div>
        {eyebrow && <span className="section-eyebrow mb-5">{eyebrow}</span>}
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-9 w-1 rounded-full bg-accent" />
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>
        </div>
        {subtitle && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
