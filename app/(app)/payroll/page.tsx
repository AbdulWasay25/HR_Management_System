'use client'

import { useMemo } from 'react'
import { toast } from 'sonner'
import { Wallet, BadgeDollarSign, Receipt, TrendingDown, Eye, Download } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { MetricCard } from '@/components/metric-card'
import { StatusBadge } from '@/components/status-badge'
import { DataTable, type Column } from '@/components/data-table'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PayslipDialog } from '@/components/payroll/payslip-dialog'
import { useRole } from '@/components/auth/role-provider'
import { AccessDenied } from '@/components/auth/access-denied'
import {
  payrollRecords,
  salaryComponents,
  deductions,
  initials,
  type PayrollRecord,
} from '@/lib/data'

function money(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

const columns: Column<PayrollRecord>[] = [
  {
    key: 'name',
    header: 'Employee',
    sortable: true,
    cell: (r) => (
      <div className="flex items-center gap-3">
        <Avatar className="size-8 border">
          <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
            {initials(r.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-medium">{r.name}</span>
          <span className="text-xs text-muted-foreground">{r.role}</span>
        </div>
      </div>
    ),
  },
  { key: 'basic', header: 'Basic', sortable: true, accessor: (r) => r.basic, cell: (r) => money(r.basic) },
  {
    key: 'allowances',
    header: 'Allowances',
    accessor: (r) => r.allowances,
    cell: (r) => money(r.allowances),
  },
  { key: 'bonus', header: 'Bonus', accessor: (r) => r.bonus, cell: (r) => money(r.bonus) },
  {
    key: 'gross',
    header: 'Gross',
    sortable: true,
    accessor: (r) => r.basic + r.allowances + r.bonus,
    cell: (r) => <span className="tabular-nums">{money(r.basic + r.allowances + r.bonus)}</span>,
  },
  {
    key: 'deductions',
    header: 'Deductions',
    accessor: (r) => r.deductions,
    cell: (r) => <span className="text-[#b91c1c] tabular-nums">- {money(r.deductions)}</span>,
  },
  {
    key: 'net',
    header: 'Net pay',
    sortable: true,
    accessor: (r) => r.basic + r.allowances + r.bonus - r.deductions,
    cell: (r) => (
      <span className="font-semibold tabular-nums">
        {money(r.basic + r.allowances + r.bonus - r.deductions)}
      </span>
    ),
  },
  { key: 'status', header: 'Status', sortable: true, cell: (r) => <StatusBadge status={r.status} /> },
  {
    key: 'actions',
    header: '',
    cell: (r) => (
      <PayslipDialog
        record={r}
        trigger={
          <Button variant="outline" size="sm">
            <Eye data-icon="inline-start" />
            Slip
          </Button>
        }
      />
    ),
  },
]

export default function PayrollPage() {
  const { persona, can } = useRole()
  const canRun = can('payroll.run') // Admin only: run payroll & adjust salary elements
  const viewAll = can('payslips.viewAll') // Admin + HR: issue / view all slips
  const viewSelf = can('payslips.viewSelf')

  // Department Manager has neither compensation permission.
  const records = viewAll ? payrollRecords : payrollRecords.filter((r) => r.name === persona.name)

  const totals = useMemo(() => {
    const gross = records.reduce((s, r) => s + r.basic + r.allowances + r.bonus, 0)
    const ded = records.reduce((s, r) => s + r.deductions, 0)
    const net = gross - ded
    const paid = records.filter((r) => r.status === 'Paid').length
    const pending = records.filter((r) => r.status !== 'Paid').length
    return { gross, ded, net, paid, pending }
  }, [records])

  const totalEarnings = salaryComponents.reduce((s, c) => s + c.amount, 0)
  const totalDeductions = deductions.reduce((s, d) => s + d.amount, 0)

  if (!viewAll && !viewSelf) {
    return <AccessDenied feature="access salary & payroll" />
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Salary & Payroll"
        description={
          canRun
            ? 'Run payroll, manage salary components and issue pay slips.'
            : viewAll
              ? 'Review pay slips and payout statuses across the organization.'
              : 'View your salary slips and payout status.'
        }
        action={
          canRun ? (
            <Button
              onClick={() =>
                toast.success('Payroll processed', {
                  description: `Net payout ${money(totals.net)} for ${payrollRecords.length} employees.`,
                })
              }
            >
              <Wallet data-icon="inline-start" />
              Run payroll
            </Button>
          ) : undefined
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Net payout"
          value={money(totals.net)}
          icon={Wallet}
          accent="success"
          hint="June 2025"
        />
        <MetricCard
          label="Gross payroll"
          value={money(totals.gross)}
          icon={BadgeDollarSign}
          accent="info"
          hint="Before deductions"
        />
        <MetricCard
          label="Total deductions"
          value={money(totals.ded)}
          icon={TrendingDown}
          accent="danger"
          hint="Tax & benefits"
        />
        <MetricCard
          label="Pending payments"
          value={totals.pending}
          icon={Receipt}
          accent="warning"
          hint={`${totals.paid} already paid`}
        />
      </div>

      <Tabs defaultValue="payroll">
        <TabsList>
          <TabsTrigger value="payroll">{viewAll ? 'Payroll' : 'My pay slips'}</TabsTrigger>
          {canRun ? <TabsTrigger value="components">Salary components</TabsTrigger> : null}
          {canRun ? <TabsTrigger value="deductions">Deductions</TabsTrigger> : null}
        </TabsList>

        <TabsContent value="payroll" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>{viewAll ? 'Payroll calculation' : 'Your pay slips'}</CardTitle>
              <CardDescription>
                Gross = basic + allowances + bonus. Net pay = gross − deductions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={records}
                searchKeys={['name']}
                searchPlaceholder="Search employee..."
                pageSize={8}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="components" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Salary components</CardTitle>
                  <CardDescription>Standard earning structure applied per pay run.</CardDescription>
                </div>
                <span className="text-sm text-muted-foreground">
                  Total earnings: <span className="font-semibold text-foreground">{money(totalEarnings)}</span>
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {salaryComponents.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-md border bg-card px-4 py-3"
                >
                  <div className="flex flex-col">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {c.type} · {c.taxable ? 'Taxable' : 'Non-taxable'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={c.taxable ? 'Taxable' : 'Non-taxable'} tone={c.taxable ? 'warning' : 'success'} />
                    <span className="font-semibold tabular-nums">{money(c.amount)}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deductions" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Deductions</CardTitle>
                  <CardDescription>Statutory and benefit deductions applied to gross pay.</CardDescription>
                </div>
                <span className="text-sm text-muted-foreground">
                  Total deductions:{' '}
                  <span className="font-semibold text-[#b91c1c]">{money(totalDeductions)}</span>
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {deductions.map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between rounded-md border bg-card px-4 py-3"
                >
                  <div className="flex flex-col">
                    <span className="font-medium">{d.name}</span>
                    <span className="text-xs text-muted-foreground">{d.type}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={d.type} tone={d.type === 'Statutory' ? 'info' : 'violet'} />
                    <span className="font-semibold tabular-nums text-[#b91c1c]">- {money(d.amount)}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
