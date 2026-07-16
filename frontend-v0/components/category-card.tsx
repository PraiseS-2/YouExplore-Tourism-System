import Link from 'next/link'
import {
  Compass,
  Landmark,
  Moon,
  Mountain,
  Palmtree,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import type { Category } from '@/lib/types'

const iconMap: Record<string, LucideIcon> = {
  palmtree: Palmtree,
  mountain: Mountain,
  landmark: Landmark,
  utensils: Utensils,
  compass: Compass,
  moon: Moon,
}

export function CategoryCard({ category }: { category: Category }) {
  const Icon = iconMap[category.icon] ?? Compass
  return (
    <Link
      href={`/attractions?category=${category.id}`}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-secondary/40 hover:shadow-md"
    >
      <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-secondary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-6" />
      </span>
      <span className="font-display text-sm font-semibold text-foreground">
        {category.label}
      </span>
      <span className="text-xs text-muted-foreground">
        {category.count} places
      </span>
    </Link>
  )
}
