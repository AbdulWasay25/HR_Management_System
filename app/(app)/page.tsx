'use client'

import { useMemo } from 'react'
import { UserCheck, UserX, Plane, Users, CalendarDays, ArrowRight, Wallet } from 'lucide-react'
import Link from 'next/link'
import { useRole } from '@/components/auth/role-provider'
import { PageHeader } from '@/components/page-header'
import { MetricCard } from '@/components/metric-card'
import { StatusBadge } from '@/components/status-badge'
import { AttendanceChart } from '@/components/dashboard/attendance-chart'
import { EmployeeDashboard } from '@/components/dashboard/employee-dashboard'
import { TimeZoneConflictResolver } from '@/components/dashboard/time-zone-conflict-resolver'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  dashboardMetrics,
  employees,
  holidays,
  leaveRequests,
  initials,
} from '@/lib/data'

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

const greetingPrefix = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardPage() {
  const { persona, role } = useRole()

  const pendingLeaves = useMemo(
    () => leaveRequests.filter((l) => l.status === 'Pending'),
    []
  )
  const upcomingHolidays = useMemo(
    () =>
      [...holidays]
        .filter((h) => new Date(h.date) >= new Date('2025-06-01'))
        .slice(0, 4),
    []
  )
  const visibleEmployees = useMemo(() => employees.slice(0, 5), [])

  // Employees get a focused self-service dashboard (no org-wide data).
  if (role === 'Employee') {
    return <EmployeeDashboard />
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`${greetingPrefix()}, "test"`}
        description="Here's what's happening across your organization today."
      />

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Employees Present" value={dashboardMetrics.present} icon={UserCheck} accent="success" hint="Checked in today" />
        <MetricCard label="Employees Absent" value={dashboardMetrics.absent} icon={UserX} accent="danger" hint="Not checked in" />
        <MetricCard label="On Leave" value={dashboardMetrics.onLeave} icon={Plane} accent="warning" hint="Approved leave" />
        <MetricCard label="Total Headcount" value={dashboardMetrics.headcount} icon={Users} accent="info" hint="Active employees" />
      </div>

      {/* Chart + pending leaves */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Attendance Summary</CardTitle>
            <CardDescription>Today, {formatDate('2025-06-22')}</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendanceChart />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CardTitle>Pending Leave Requests</CardTitle>
                <Badge variant="secondary">{pendingLeaves.length}</Badge>
              </div>
              <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/leaves" />}>
                View all
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {pendingLeaves.map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted/50">
                <Avatar className="size-9 border">
                  <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                    {initials(l.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{l.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {l.type} · {formatDate(l.from)} – {formatDate(l.to)} · {l.days}d
                  </p>
                </div>
                <StatusBadge status={l.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <TimeZoneConflictResolver />

      {/* Holidays + summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Upcoming Company Holidays</CardTitle>
              <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/holidays" />}>
                Calendar
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col">
            {upcomingHolidays.map((h, i) => (
              <div key={h.id}>
                {i > 0 && <Separator />}
                <div className="flex items-center gap-4 py-3">
                  <div className="flex size-12 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="text-[10px] font-medium uppercase">
                      {new Date(h.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-base font-bold leading-none">
                      {new Date(h.date).getDate()}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{h.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(h.date).toLocaleDateString('en-US', { weekday: 'long' })}
                    </p>
                  </div>
                  <StatusBadge status={h.type} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leave Approvals</CardTitle>
            <CardDescription>Requests awaiting your decision</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-6">
            <div className="flex size-20 items-center justify-center rounded-full bg-warning/10">
              <span className="text-3xl font-bold text-warning">{pendingLeaves.length}</span>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {pendingLeaves.length} leave requests need approval
            </p>
            <Button className="w-full" nativeButton={false} render={<Link href="/leaves" />}>
              Review requests
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Employee overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle>Employee Overview</CardTitle>
              <CardDescription>All active employees in your organization</CardDescription>
            </div>
            <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/teams" />}>
              Manage teams
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/60 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-semibold">Employee</th>
                  <th className="px-4 py-3 font-semibold">Department</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Join Date</th>
                </tr>
              </thead>
              <tbody>
                {visibleEmployees.map((e) => (
                  <tr key={e.id} className="border-t odd:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8 border">
                          <AvatarFallback className="text-xs font-medium" style={{ backgroundColor: `${e.avatarColor}1a`, color: e.avatarColor }}>
                            {initials(e.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{e.name}</p>
                          <p className="text-xs text-muted-foreground">{e.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{e.department}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={e.status} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(e.joinDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
