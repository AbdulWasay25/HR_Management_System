import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StarRating({
  value,
  count,
  size = 'sm',
  showValue = true,
  className,
}: {
  value: number
  count?: number
  size?: 'sm' | 'md'
  showValue?: boolean
  className?: string
}) {
  const starSize = size === 'md' ? 'size-4' : 'size-3.5'
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(value)
          return (
            <Star
              key={i}
              className={cn(
                starSize,
                filled ? 'fill-[#d97706] text-[#d97706]' : 'fill-transparent text-muted-foreground/40',
              )}
            />
          )
        })}
      </div>
      {showValue ? (
        <span className="text-sm font-semibold tabular-nums text-foreground">
          {value.toFixed(1)}
        </span>
      ) : null}
      {count != null ? (
        <span className="text-xs text-muted-foreground">
          ({count} {count === 1 ? 'review' : 'reviews'})
        </span>
      ) : null}
      <span className="sr-only">{`Rated ${value.toFixed(1)} out of 5`}</span>
    </div>
  )
}
