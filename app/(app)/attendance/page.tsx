'use client'

import { useMemo } from 'react'
import { toast } from 'sonner'
import { Download, Clock } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { CheckInCard } from '@/components/attendance/check-in-card'
import { StatusBadge } from '@/components/status-badge'
import { DataTable, type Column } from '@/components/data-table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useRole } from '@/components/auth/role-provider'
import { isDepartmentScoped } from '@/lib/roles'
import { departmentOfEmployee, initials } from '@/lib/data'
import { attendanceLogs, type AttendanceLog } from '@/lib/data/attendance'

const columns: Column<AttendanceLog>[] = [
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
        <span className="font-medium">{r.name}</span>
      </div>
    ),
  },
  { key: 'date', header: 'Date', sortable: true, cell: (r) => <span className="text-muted-foreground">{r.date}</span> },
  { key: 'checkIn', header: 'Check In', cell: (r) => r.checkIn ?? <span className="text-muted-foreground">—</span> },
  { key: 'checkOut', header: 'Check Out', cell: (r) => r.checkOut ?? <span className="text-muted-foreground">—</span> },
  { key: 'status', header: 'Status', sortable: true, cell: (r) => <StatusBadge status={r.status} /> },
]

function DateRangeFilter() {
  return (
    <div className="flex items-center gap-2">
      <Input type="date" defaultValue="2025-06-16" className="h-9 w-auto" aria-label="From date" />
      <span className="text-sm text-muted-foreground">to</span>
      <Input type="date" defaultValue="2025-06-22" className="h-9 w-auto" aria-label="To date" />
    </div>
  )
}

export default function AttendancePage() {
  const { role, persona, can } = useRole()
  const canViewTeam = can('attendance.team') // review team attendance logs

  const deptScoped = isDepartmentScoped(role)

  // Scope the logs: department-scoped for managers, own-only for individuals.
  const scoped = useMemo(
    () =>
      deptScoped
        ? attendanceLogs.filter((l) => departmentOfEmployee(l.name) === persona.department)
        : canViewTeam
          ? attendanceLogs
          : attendanceLogs.filter((l) => l.name === persona.name),
    [deptScoped, persona.department, canViewTeam, persona.name],
  )

  // Inline filters instead of cascading useMemo
  const lateArrivals = scoped.filter((l) => l.status === 'Late')
  const absent = scoped.filter((l) => l.status === 'Absent')
  const informed = absent.filter((a) => a.informed)
  const uninformed = absent.filter((a) => !a.informed)
  const teamLogs = scoped

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Attendance"
        description={
          canViewTeam
            ? 'Track daily check-ins, late arrivals and absences.'
            : 'Check in and out, and view your own attendance history.'
        }
        action={
          canViewTeam ? (
            <Button
              variant="outline"
              onClick={() => toast.success('Absent report generated', { description: 'Your download will begin shortly.' })}
            >
              <Download data-icon="inline-start" />
              Absent Reports
            </Button>
          ) : undefined
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <CheckInCard />
        </div>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>{canViewTeam ? 'Attendance Logs' : 'My Attendance'}</CardTitle>
                <CardDescription>
                  {canViewTeam
                    ? 'Daily check-in and check-out records'
                    : 'Your recent check-in and check-out records'}
                </CardDescription>
              </div>
              <DateRangeFilter />
            </div>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={teamLogs}
              searchKeys={['name']}
              searchPlaceholder="Search employee..."
              pageSize={6}
            />
          </CardContent>
        </Card>
      </div>

      {canViewTeam ? (
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-warning" />
              <CardTitle>Late Arrivals</CardTitle>
            </div>
            <CardDescription>Checked in after 9:00 AM</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {lateArrivals.map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-md border bg-card px-3 py-2.5">
                <Avatar className="size-8 border">
                  <AvatarFallback className="bg-warning/10 text-xs font-medium text-warning">
                    {initials(l.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="flex-1 text-sm font-medium">{l.name}</span>
                <span className="text-sm text-muted-foreground">{l.checkIn}</span>
                <StatusBadge status="Late" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Absentees</CardTitle>
            <CardDescription>Informed vs uninformed absences</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="informed">
              <TabsList>
                <TabsTrigger value="informed">Informed ({informed.length})</TabsTrigger>
                <TabsTrigger value="uninformed">Uninformed ({uninformed.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="informed" className="flex flex-col gap-2 pt-2">
                {informed.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted-foreground">No informed absences.</p>
                ) : (
                  informed.map((a) => (
                    <div key={a.id} className="flex items-center gap-3 rounded-md border bg-card px-3 py-2.5">
                      <Avatar className="size-8 border">
                        <AvatarFallback className="bg-success/10 text-xs font-medium text-success">
                          {initials(a.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="flex-1 text-sm font-medium">{a.name}</span>
                      <StatusBadge status="Informed" />
                    </div>
                  ))
                )}
              </TabsContent>
              <TabsContent value="uninformed" className="flex flex-col gap-2 pt-2">
                {uninformed.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted-foreground">No uninformed absences.</p>
                ) : (
                  uninformed.map((a) => (
                    <div key={a.id} className="flex items-center gap-3 rounded-md border bg-card px-3 py-2.5">
                      <Avatar className="size-8 border">
                        <AvatarFallback className="bg-destructive/10 text-xs font-medium text-destructive">
                          {initials(a.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="flex-1 text-sm font-medium">{a.name}</span>
                      <StatusBadge status="Uninformed" />
                    </div>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      ) : null}
    </div>
  )
}
