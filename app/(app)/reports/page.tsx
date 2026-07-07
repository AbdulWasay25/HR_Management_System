'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Users, CalendarCheck, Plane, Wallet, Download, type LucideIcon } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface ReportConfig {
  id: string
  title: string
  description: string
  icon: LucideIcon
  columns: string[]
  rows: (string | number)[][]
}

const reports: ReportConfig[] = [
  {
    id: 'headcount',
    title: 'Headcount Report',
    description: 'Active employees grouped by department.',
    icon: Users,
    columns: ['Department', 'Manager', 'Headcount', 'Open Roles'],
    rows: [
      ['Engineering', 'Sarah Chen', 4, 2],
      ['Design', 'Marcus Reid', 2, 1],
      ['Marketing', 'Priya Nair', 2, 0],
      ['Sales', 'David Okafor', 2, 1],
      ['Finance', 'James Wright', 1, 0],
      ['People', 'Aisha Khan', 1, 1],
    ],
  },
  {
    id: 'attendance',
    title: 'Attendance Summary',
    description: 'Average attendance metrics by department.',
    icon: CalendarCheck,
    columns: ['Department', 'Avg. Check-in', 'Present %', 'Late Arrivals'],
    rows: [
      ['Engineering', '09:04', '96%', 3],
      ['Design', '09:12', '94%', 2],
      ['Marketing', '08:58', '98%', 1],
      ['Sales', '09:20', '91%', 5],
      ['Finance', '08:50', '99%', 0],
      ['People', '09:02', '97%', 1],
    ],
  },
  {
    id: 'leave',
    title: 'Leave Summary',
    description: 'Allocated vs. used leave balances by type.',
    icon: Plane,
    columns: ['Leave Type', 'Allocated', 'Used', 'Remaining'],
    rows: [
      ['Annual', 240, 132, 108],
      ['Sick', 120, 47, 73],
      ['Personal', 60, 18, 42],
      ['Unpaid', 30, 6, 24],
    ],
  },
  {
    id: 'payroll',
    title: 'Payroll Summary',
    description: 'Gross pay, deductions, and net pay by period.',
    icon: Wallet,
    columns: ['Period', 'Gross Pay', 'Deductions', 'Net Pay'],
    rows: [
      ['Apr 2025', '$182,400', '$28,900', '$153,500'],
      ['May 2025', '$184,100', '$29,200', '$154,900'],
      ['Jun 2025', '$186,750', '$30,050', '$156,700'],
    ],
  },
]

function toCsv(columns: string[], rows: (string | number)[][]) {
  const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
  return [columns, ...rows].map((row) => row.map(escape).join(',')).join('\n')
}

function ReportCard({ config }: { config: ReportConfig }) {
  const { title, description, icon: Icon, columns, rows } = config
  const [from, setFrom] = useState('2025-04-01')
  const [to, setTo] = useState('2025-06-30')

  function exportCsv() {
    const csv = toCsv(columns, rows)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${config.id}-report.csv`
    link.click()
    URL.revokeObjectURL(url)
    toast.success(`${title} exported`)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Icon className="size-[18px]" />
            </span>
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-base">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <Field className="w-36">
              <FieldLabel className="text-xs">From</FieldLabel>
              <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </Field>
            <Field className="w-36">
              <FieldLabel className="text-xs">To</FieldLabel>
              <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </Field>
            <Button variant="outline" onClick={exportCsv}>
              <Download data-icon="inline-start" />
              Export CSV
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col, i) => (
                <TableHead key={col} className={i === 0 ? '' : 'text-right'}>
                  {col}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, ri) => (
              <TableRow key={ri}>
                {row.map((cell, ci) => (
                  <TableCell
                    key={ci}
                    className={
                      ci === 0
                        ? 'font-medium'
                        : 'text-right text-muted-foreground tabular-nums'
                    }
                  >
                    {cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reports"
        description="Generate and export HR reports across headcount, attendance, leave, and payroll."
      />

      <div className="flex flex-col gap-6">
        {reports.map((config) => (
          <ReportCard key={config.id} config={config} />
        ))}
      </div>
    </div>
  )
}
