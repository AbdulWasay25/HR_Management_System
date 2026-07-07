'use client'

import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Check, X, Plus, CalendarDays, CalendarCheck, CalendarClock, Hourglass } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { MetricCard } from '@/components/metric-card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Info } from 'lucide-react'
import { useRole } from '@/components/auth/role-provider'
import { isDepartmentScoped } from '@/lib/roles'
import { departmentOfEmployee, initials } from '@/lib/data'
import { leaveRequests, leaveBalances, employeeLeaveBalances, type LeaveRequest } from '@/lib/data/leaves'

const leaveTypeColors: Record<string, string> = {
  Annual: 'bg-chart-1',
  Sick: 'bg-chart-4',
  Personal: 'bg-chart-2',
  Unpaid: 'bg-muted-foreground',
}

type StatusFilter = 'All' | 'Pending' | 'Approved' | 'Rejected'

export default function LeavesPage() {
  const { role, persona, can } = useRole()
  const canApprove = can('leaves.approve')
  // HR / managers / admin can see the whole team; everyone else sees only their own.
  const canViewTeam = can('attendance.team') || canApprove

  const [requests, setRequests] = useState<LeaveRequest[]>(leaveRequests)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')

  function decide(id: string, status: 'Approved' | 'Rejected') {
    if (!canApprove) return
    const request = requests.find((r) => r.id === id)
    if (!request) return
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
    toast.success(`Notification sent to ${request.name}`, {
      description: `Leave request ${status.toLowerCase()}`,
    })
  }

  const deptScoped = isDepartmentScoped(role)

  // Scope the request list and balances once: team-wide for approvers/HR
  // (department-scoped for managers), own-only for individuals.
  const scoped = useMemo(() => {
    if (!canViewTeam) return requests.filter((r) => r.name === persona.name)
    if (deptScoped) {
      return requests.filter((r) => departmentOfEmployee(r.name) === persona.department)
    }
    return requests
  }, [requests, canViewTeam, deptScoped, persona.name, persona.department])

  const teamBalances = useMemo(
    () =>
      deptScoped
        ? employeeLeaveBalances.filter((e) => e.department === persona.department)
        : employeeLeaveBalances,
    [deptScoped, persona.department],
  )

  // Inline filter instead of multiple useMemo layers
  const pending = scoped.filter((r) => r.status === 'Pending')
  const approved = scoped.filter((r) => r.status === 'Approved')
  const rejected = scoped.filter((r) => r.status === 'Rejected')
  const visibleRequests = statusFilter === 'All' ? scoped : scoped.filter((r) => r.status === statusFilter)

  // Entitlement totals: org-wide for team viewers, personal for individuals.
  const totals = useMemo(() => {
    const source = canViewTeam
      ? teamBalances
      : employeeLeaveBalances.filter((e) => e.name === persona.name)
    const total = source.reduce((sum, e) => sum + e.total, 0)
    const used = source.reduce((sum, e) => sum + e.used, 0)
    return { total, used, remaining: total - used }
  }, [canViewTeam, teamBalances, persona.name])

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Vacation & Leaves"
        description={
          canViewTeam
            ? 'Review requests and track time-off balances across the team.'
            : 'Submit time-off requests and track your own balance.'
        }
        action={
          <Dialog>
            <DialogTrigger
              render={
                <Button>
                  <Plus data-icon="inline-start" />
                  Request leave
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New leave request</DialogTitle>
                <DialogDescription>Submit a time-off request for approval.</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4 py-2">
                <Field>
                  <FieldLabel>Leave type</FieldLabel>
                  <Select defaultValue="Annual">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Annual">Annual leave</SelectItem>
                        <SelectItem value="Sick">Sick leave</SelectItem>
                        <SelectItem value="Personal">Personal</SelectItem>
                        <SelectItem value="Unpaid">Unpaid</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel>From</FieldLabel>
                    <Input type="date" />
                  </Field>
                  <Field>
                    <FieldLabel>To</FieldLabel>
                    <Input type="date" />
                  </Field>
                </div>
                <Field>
                  <FieldLabel>Reason</FieldLabel>
                  <Textarea placeholder="Add a short note..." rows={3} />
                </Field>
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <DialogClose
                  render={
                    <Button onClick={() => toast.success('Leave request submitted')}>
                      Submit request
                    </Button>
                  }
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Total leaves"
          value={totals.total}
          icon={CalendarDays}
          accent="info"
          hint="Entitlement across team"
        />
        <MetricCard
          label="Leaves used"
          value={totals.used}
          icon={CalendarCheck}
          accent="violet"
          hint={`${Math.round((totals.used / totals.total) * 100)}% of entitlement`}
        />
        <MetricCard
          label="Leaves remaining"
          value={totals.remaining}
          icon={CalendarClock}
          accent="success"
          hint="Available to book"
        />
        <MetricCard
          label="Pending requests"
          value={pending.length}
          icon={Hourglass}
          accent="warning"
          hint="Awaiting approval"
        />
      </div>

      {canViewTeam && !canApprove ? (
        <Alert>
          <Info className="size-4" />
          <AlertTitle>View-only approvals</AlertTitle>
          <AlertDescription>
            As {role}, you can review leave requests and balances, but approving or rejecting team
            leaves is reserved for Department Managers.
          </AlertDescription>
        </Alert>
      ) : null}

      <Tabs defaultValue="requests">
        <TabsList>
          <TabsTrigger value="requests">
            Requests
            {pending.length > 0 ? (
              <span className="ml-2 inline-flex size-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                {pending.length}
              </span>
            ) : null}
          </TabsTrigger>
          {canViewTeam ? <TabsTrigger value="employees">Employee balances</TabsTrigger> : null}
          <TabsTrigger value="types">{canViewTeam ? 'Leave types' : 'My balance'}</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="mt-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <StatusBadge status="Pending" /> {pending.length}
              <StatusBadge status="Approved" className="ml-2" /> {approved.length}
              <StatusBadge status="Rejected" className="ml-2" /> {rejected.length}
            </div>
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Filter status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="All">All statuses</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {visibleRequests.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                No {statusFilter.toLowerCase()} requests.
              </CardContent>
            </Card>
          ) : (
            visibleRequests.map((r) => (
              <Card key={r.id}>
                <CardContent className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-10 border">
                      <AvatarFallback className="bg-primary/10 text-sm font-medium text-primary">
                        {initials(r.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium">{r.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {r.type} · {r.from} – {r.to} · {r.days} day{r.days > 1 ? 's' : ''}
                      </span>
                      <span className="text-sm text-muted-foreground">{r.reason}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <StatusBadge status={r.status} />
                    {r.status === 'Pending' && canApprove ? (
                      <>
                        <Button
                          variant="outline"
                          size="icon-sm"
                          aria-label="Approve"
                          onClick={() => decide(r.id, 'Approved')}
                        >
                          <Check />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon-sm"
                          aria-label="Reject"
                          onClick={() => decide(r.id, 'Rejected')}
                        >
                          <X />
                        </Button>
                      </>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="employees" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {teamBalances.map((e) => {
              const remaining = e.total - e.used
              const pct = Math.round((e.used / e.total) * 100)
              return (
                <Card key={e.id}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9 border">
                        <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                          {initials(e.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <CardTitle className="text-base">{e.name}</CardTitle>
                        <CardDescription>{e.department}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-md bg-muted/50 py-2">
                        <p className="text-lg font-semibold tabular-nums">{e.total}</p>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Total</p>
                      </div>
                      <div className="rounded-md bg-muted/50 py-2">
                        <p className="text-lg font-semibold tabular-nums">{e.used}</p>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Used</p>
                      </div>
                      <div className="rounded-md bg-muted/50 py-2">
                        <p className="text-lg font-semibold tabular-nums text-[#16a34a]">{remaining}</p>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Left</p>
                      </div>
                    </div>
                    <Progress value={pct} />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{pct}% used</span>
                      {e.pending > 0 ? (
                        <span className="text-[#b45309]">{e.pending} day(s) pending</span>
                      ) : (
                        <span>No pending</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="types" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {leaveBalances.map((b) => {
              const pct = Math.round((b.used / b.total) * 100)
              return (
                <Card key={b.type}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <span className={`size-2.5 rounded-full ${leaveTypeColors[b.type] ?? 'bg-primary'}`} />
                      {b.type} leave
                    </CardTitle>
                    <CardDescription>
                      {b.used} of {b.total} days used
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2">
                    <Progress value={pct} />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{b.total - b.used} days remaining</span>
                      <span className="font-medium">{pct}%</span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
