import { cn } from '@/lib/utils'

type Tone = 'success' | 'warning' | 'danger' | 'info' | 'violet' | 'neutral'

const toneMap: Record<Tone, string> = {
  success: 'bg-[#16a34a]/12 text-[#15803d]',
  warning: 'bg-[#d97706]/12 text-[#b45309]',
  danger: 'bg-[#dc2626]/12 text-[#b91c1c]',
  info: 'bg-[#2563eb]/12 text-[#1d4ed8]',
  violet: 'bg-[#7c3aed]/12 text-[#6d28d9]',
  neutral: 'bg-slate-500/12 text-slate-600',
}

const labelToTone: Record<string, Tone> = {
  Active: 'success',
  Present: 'success',
  Approved: 'success',
  Completed: 'success',
  Paid: 'success',
  Processing: 'info',
  Pending: 'warning',
  Late: 'warning',
  'On Leave': 'warning',
  'In Progress': 'warning',
  Probation: 'violet',
  Absent: 'danger',
  Rejected: 'danger',
  Uninformed: 'danger',
  Informed: 'success',
  Public: 'info',
  Optional: 'violet',
}

export function StatusBadge({
  status,
  tone,
  className,
}: {
  status: string
  tone?: Tone
  className?: string
}) {
  const resolved = tone ?? labelToTone[status] ?? 'neutral'
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium leading-5',
        toneMap[resolved],
        className,
      )}
    >
      {status}
    </span>
  )
}
