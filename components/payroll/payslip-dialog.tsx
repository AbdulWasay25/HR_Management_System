'use client'

import { type ReactNode } from 'react'
import { Download } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog'
import { StatusBadge } from '@/components/status-badge'
import { initials, type PayrollRecord } from '@/lib/data'

function money(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className={strong ? 'font-medium' : 'text-muted-foreground'}>{label}</span>
      <span className={strong ? 'font-semibold tabular-nums' : 'tabular-nums'}>{value}</span>
    </div>
  )
}

export function PayslipDialog({ record, trigger }: { record: PayrollRecord; trigger: ReactNode }) {
  const gross = record.basic + record.allowances + record.bonus
  const net = gross - record.deductions

  return (
    <Dialog>
      <DialogTrigger render={trigger as React.ReactElement} />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Pay slip</DialogTitle>
          <DialogDescription>
            {record.payPeriod} · {record.employeeId}
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-3">
          <Avatar className="size-10 border">
            <AvatarFallback className="bg-primary/10 text-sm font-medium text-primary">
              {initials(record.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium">{record.name}</span>
            <span className="text-sm text-muted-foreground">
              {record.role} · {record.department}
            </span>
          </div>
          <StatusBadge status={record.status} className="ml-auto" />
        </div>

        <Separator />

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Earnings</p>
          <Row label="Basic salary" value={money(record.basic)} />
          <Row label="Allowances" value={money(record.allowances)} />
          <Row label="Bonus" value={money(record.bonus)} />
          <Row label="Gross pay" value={money(gross)} strong />
        </div>

        <Separator />

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deductions</p>
          <Row label="Total deductions" value={`- ${money(record.deductions)}`} strong />
        </div>

        <Separator />

        <div className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-3">
          <span className="text-sm font-semibold">Net pay</span>
          <span className="text-lg font-bold tabular-nums text-[#16a34a]">{money(net)}</span>
        </div>

        <Button
          variant="outline"
          onClick={() => toast.success('Pay slip downloaded', { description: `${record.name} · ${record.payPeriod}` })}
        >
          <Download data-icon="inline-start" />
          Download PDF
        </Button>
      </DialogContent>
    </Dialog>
  )
}
