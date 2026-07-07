import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type Accent = 'success' | 'warning' | 'danger' | 'info' | 'violet'

const accentMap: Record<Accent, { border: string; icon: string; bg: string }> = {
  success: { border: 'border-l-[#16a34a]', icon: 'text-[#16a34a]', bg: 'bg-[#16a34a]/10' },
  warning: { border: 'border-l-[#d97706]', icon: 'text-[#d97706]', bg: 'bg-[#d97706]/10' },
  danger: { border: 'border-l-[#dc2626]', icon: 'text-[#dc2626]', bg: 'bg-[#dc2626]/10' },
  info: { border: 'border-l-[#2563eb]', icon: 'text-[#2563eb]', bg: 'bg-[#2563eb]/10' },
  violet: { border: 'border-l-[#7c3aed]', icon: 'text-[#7c3aed]', bg: 'bg-[#7c3aed]/10' },
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  accent,
  hint,
}: {
  label: string
  value: string | number
  icon: LucideIcon
  accent: Accent
  hint?: string
}) {
  const a = accentMap[accent]
  return (
    <Card className={cn('flex-row items-center justify-between gap-4 border-l-4 p-5', a.border)}>
      <div className="flex flex-col gap-1.5">
        <span className="card-label">{label}</span>
        <span className="text-[28px] font-bold leading-none tabular-nums">{value}</span>
        {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
      </div>
      <div className={cn('flex size-12 shrink-0 items-center justify-center rounded-lg', a.bg)}>
        <Icon className={cn('size-6', a.icon)} />
      </div>
    </Card>
  )
}
