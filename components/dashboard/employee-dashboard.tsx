'use client'

import { useEffect, useState } from 'react'
import {
  Clock,
  LogIn,
  LogOut,
  CalendarDays,
  Wallet,
  Plane,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import Link from 'next/link'
import { useRole } from '@/components/auth/role-provider'
import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { TimeZoneConflictResolver } from '@/components/dashboard/time-zone-conflict-resolver'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  employees,
  leaveRequests,
  employeeLeaveBalances,
  payrollRecords,
  attendanceLogs,
} from '@/lib/data'

function greetingPrefix() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function money(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

// Circular progress ring used for attendance percentage.
function ProgressRing({
  value,
  size = 132,
  stroke = 12,
  color,
}: {
  value: number
  size?: number
  stroke?: number
  color: string
}) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" role="img" aria-label={`${value}% attendance`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--muted)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 700ms ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold tabular-nums">{value}%</span>
        <span className="text-[11px] text-muted-foreground">this month</span>
      </div>
    </div>
  )
}

export function EmployeeDashboard() {
  const { persona } = useRole()

  // Resolve the signed-in employee's own records (self-service only).
  const me = employees.find((e) => e.name === persona.name)
  const myLeaves = leaveRequests.filter((l) => l.name === persona.name)
  const myBalance = employeeLeaveBalances.find((b) => b.name === persona.name)
  const myPay = payrollRecords.find((p) => p.name === persona.name)
  const myAttendanceToday = attendanceLogs.find((a) => a.name === persona.name)

  // Mock monthly attendance figures (would come from an attendance service).
  const currentMonthPct = 96
  const previousMonthPct = 89
  const monthDelta = currentMonthPct - previousMonthPct

  const remaining = myBalance ? myBalance.total - myBalance.used : 0
  const gross = myPay ? myPay.basic + myPay.allowances + myPay.bonus : 0
  const net = myPay ? gross - myPay.deductions : 0

  // Interactive check-in / check-out state.
  const [now, setNow] = useState<Date>(new Date())
  const [checkIn, setCheckIn] = useState<string | null>(myAttendanceToday?.checkIn ?? null)
  const [checkOut, setCheckOut] = useState<string | null>(myAttendanceToday?.checkOut ?? null)

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const clockTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const stamp = () => now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

  const accent = persona.accent

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`${greetingPrefix()}, ${persona.firstName}`}
        description="Your personal workspace — attendance, leave, and pay at a glance."
      />

      {/* Top row: live check-in/out + leave balance + pay */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Interactive attendance clock */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="size-4" style={{ color: accent }} />
              Today
            </CardTitle>
            <CardDescription>{formatDate(new Date().toISOString())}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <div
              className="w-full rounded-lg border py-4 text-center"
              style={{ backgroundColor: `${accent}0d` }}
            >
              <p className="font-mono text-3xl font-bold tabular-nums tracking-tight">{clockTime}</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-3">
              <div className="rounded-lg border p-3 text-center">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Check in</p>
                <p className="text-lg font-semibold tabular-nums">{checkIn ?? '--:--'}</p>
              </div>
              <div className="rounded-lg border p-3 text-center">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Check out</p>
                <p className="text-lg font-semibold tabular-nums">{checkOut ?? '--:--'}</p>
              </div>
            </div>
            {!checkIn ? (
              <Button className="w-full" onClick={() => setCheckIn(stamp())}>
                <LogIn data-icon="inline-start" />
                Check in
              </Button>
            ) : !checkOut ? (
              <Button className="w-full" variant="outline" onClick={() => setCheckOut(stamp())}>
                <LogOut data-icon="inline-start" />
                Check out
              </Button>
            ) : (
              <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#16a34a]/10 py-2.5 text-sm font-medium text-[#15803d]">
                <CheckCircle2 className="size-4" />
                Day complete
              </div>
            )}
          </CardContent>
        </Card>

        {/* Attendance percentage ring */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="size-4" style={{ color: accent }} />
              Attendance
            </CardTitle>
            <CardDescription>Monthly presence rate</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <ProgressRing value={currentMonthPct} color={accent} />
            <div className="flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm">
              <span className="text-muted-foreground">Previous month</span>
              <span className="font-semibold tabular-nums">{previousMonthPct}%</span>
            </div>
            <div
              className={`flex items-center gap-1.5 text-xs font-medium ${
                monthDelta >= 0 ? 'text-[#15803d]' : 'text-[#b91c1c]'
              }`}
            >
              {monthDelta >= 0 ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
              {monthDelta >= 0 ? '+' : ''}
              {monthDelta}% vs last month
            </div>
          </CardContent>
        </Card>

        {/* Salary status */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="size-4" style={{ color: accent }} />
              Latest Payslip
            </CardTitle>
            <CardDescription>{myPay?.payPeriod ?? 'Current period'}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Net pay</p>
                <p className="text-2xl font-bold tabular-nums">{money(net)}</p>
              </div>
              {myPay && <StatusBadge status={myPay.status} />}
            </div>
            <Separator />
            <div className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gross</span>
                <span className="tabular-nums">{money(gross)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Deductions</span>
                <span className="tabular-nums text-[#b91c1c]">-{money(myPay?.deductions ?? 0)}</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-1 w-full" nativeButton={false} render={<Link href="/payroll" />}>
              View payslip
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Leave balance summary cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="p-4">
          <p className="card-label">Leave Balance</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{remaining}</p>
          <p className="text-xs text-muted-foreground">days remaining</p>
        </Card>
        <Card className="p-4">
          <p className="card-label">Used</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{myBalance?.used ?? 0}</p>
          <p className="text-xs text-muted-foreground">of {myBalance?.total ?? 0} days</p>
        </Card>
        <Card className="p-4">
          <p className="card-label">Pending</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{myBalance?.pending ?? 0}</p>
          <p className="text-xs text-muted-foreground">awaiting approval</p>
        </Card>
        <Card className="p-4">
          <p className="card-label">Today</p>
          <p className="mt-1 text-lg font-semibold">
            <StatusBadge status={checkOut || checkIn ? 'Present' : myAttendanceToday?.status ?? 'Absent'} />
          </p>
          <p className="mt-1 text-xs text-muted-foreground">attendance status</p>
        </Card>
      </div>

      <TimeZoneConflictResolver defaultProjectId="platform-launch" />

      {/* My leave applications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Plane className="size-4" style={{ color: accent }} />
              <CardTitle>My Leave Applications</CardTitle>
            </div>
            <Button size="sm" nativeButton={false} render={<Link href="/leaves" />}>
              Apply for leave
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col">
          {myLeaves.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">No leave applications yet.</p>
          ) : (
            myLeaves.map((l, i) => (
              <div key={l.id}>
                {i > 0 && <Separator />}
                <div className="flex items-center gap-3 py-3">
                  <div className="flex size-10 flex-col items-center justify-center rounded-lg bg-muted text-center">
                    <span className="text-sm font-bold leading-none tabular-nums">{l.days}</span>
                    <span className="text-[9px] uppercase text-muted-foreground">days</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{l.type} Leave</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {formatDate(l.from)} – {formatDate(l.to)}
                    </p>
                  </div>
                  <StatusBadge status={l.status} />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
