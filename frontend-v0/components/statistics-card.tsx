import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StatisticsCard({
  label,
  value,
  icon: Icon,
  trend,
  className,
}: {
  label: string
  value: string
  icon: LucideIcon
  trend?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm',
        className,
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-secondary">
        <Icon className="size-6" />
      </span>
      <div>
        <p className="font-display text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
        {trend ? (
          <p className="mt-0.5 text-xs font-medium text-secondary">{trend}</p>
        ) : null}
      </div>
    </div>
  )
}
