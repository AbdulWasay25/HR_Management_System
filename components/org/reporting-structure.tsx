'use client'

import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Pencil, Plus, GitBranch, UserCog } from 'lucide-react'
import { StatusBadge } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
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
import { useRole } from '@/components/auth/role-provider'
import { isDepartmentScoped } from '@/lib/roles'

type ApprovalLevel = '1st' | '2nd'

interface ReportingRow {
  id: string
  employee: string
  role: string
  department: string
  manager: string
  level: ApprovalLevel
}

interface Delegation {
  id: string
  employee: string
  acting: string
  from: string
  to: string
  status: 'Active' | 'Upcoming'
}

// Candidate managers used in the Edit panel dropdown.
const MANAGERS = [
  'Sarah Chen',
  'Marcus Reid',
  'Priya Nair',
  'David Okafor',
  'James Wright',
  'Aisha Khan',
  'Olivia Bennett',
]

const initialRows: ReportingRow[] = [
  { id: 'r1', employee: 'Tom Becker', role: 'Junior Engineer', department: 'Engineering', manager: 'Sarah Chen', level: '1st' },
  { id: 'r2', employee: 'Kenji Tanaka', role: 'Senior Engineer', department: 'Engineering', manager: 'Sarah Chen', level: '2nd' },
  { id: 'r3', employee: 'Elena Petrova', role: 'Engineer', department: 'Engineering', manager: 'Sarah Chen', level: '1st' },
  { id: 'r4', employee: 'Lucia Gomez', role: 'Designer', department: 'Design', manager: 'Marcus Reid', level: '1st' },
  { id: 'r5', employee: 'Fatima Ali', role: 'Content Lead', department: 'Marketing', manager: 'Priya Nair', level: '2nd' },
  { id: 'r6', employee: 'Noah Smith', role: 'Sales Rep', department: 'Sales', manager: 'David Okafor', level: '1st' },
  { id: 'r7', employee: 'David Okafor', role: 'Account Executive', department: 'Sales', manager: 'Olivia Bennett', level: '2nd' },
  { id: 'r8', employee: 'James Wright', role: 'Financial Analyst', department: 'Finance', manager: 'Olivia Bennett', level: '1st' },
  { id: 'r9', employee: 'Aisha Khan', role: 'HR Specialist', department: 'People', manager: 'Olivia Bennett', level: '2nd' },
  { id: 'r10', employee: 'Marcus Reid', role: 'Lead Designer', department: 'Design', manager: 'Olivia Bennett', level: '2nd' },
]

const initialDelegations: Delegation[] = [
  { id: 'd1', employee: 'Priya Nair', acting: 'Fatima Ali', from: '2025-06-25', to: '2025-07-02', status: 'Active' },
  { id: 'd2', employee: 'Sarah Chen', acting: 'Kenji Tanaka', from: '2025-07-14', to: '2025-07-18', status: 'Upcoming' },
  { id: 'd3', employee: 'David Okafor', acting: 'Noah Smith', from: '2025-08-01', to: '2025-08-05', status: 'Upcoming' },
]

export function ReportingStructure() {
  const { role, persona, can } = useRole()
  const canEdit = can('employees.manage') // Administrators & HR Managers only
  const deptScoped = isDepartmentScoped(role)

  const [rows, setRows] = useState<ReportingRow[]>(initialRows)
  const [delegations] = useState<Delegation[]>(initialDelegations)
  const [editing, setEditing] = useState<ReportingRow | null>(null)
  const [draftManager, setDraftManager] = useState<string>('')
  const [draftLevel, setDraftLevel] = useState<ApprovalLevel>('1st')

  // Department Managers see a read-only table scoped to their own department.
  const visibleRows = useMemo(
    () => (deptScoped ? rows.filter((r) => r.department === persona.department) : rows),
    [rows, deptScoped, persona.department],
  )

  function openEdit(row: ReportingRow) {
    setEditing(row)
    setDraftManager(row.manager)
    setDraftLevel(row.level)
  }

  function saveEdit() {
    if (!editing) return
    setRows((prev) =>
      prev.map((r) => (r.id === editing.id ? { ...r, manager: draftManager, level: draftLevel } : r)),
    )
    toast.success(`Updated reporting line for ${editing.employee}`)
    setEditing(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-start gap-3">
            <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
              <GitBranch className="size-[18px]" />
            </span>
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-base">Reporting Structure</CardTitle>
              <CardDescription>
                {deptScoped
                  ? `Read-only view for the ${persona.department} department.`
                  : 'Direct managers and approval levels for each employee.'}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Direct Manager</TableHead>
                <TableHead>Approval Level</TableHead>
                {canEdit ? <TableHead className="text-right">Actions</TableHead> : null}
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleRows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={canEdit ? 6 : 5} className="py-10 text-center text-muted-foreground">
                    No employees to show.
                  </TableCell>
                </TableRow>
              ) : (
                visibleRows.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.employee}</TableCell>
                    <TableCell className="text-muted-foreground">{r.role}</TableCell>
                    <TableCell className="text-muted-foreground">{r.department}</TableCell>
                    <TableCell>{r.manager}</TableCell>
                    <TableCell>
                      <StatusBadge
                        status={`${r.level} level`}
                        tone={r.level === '1st' ? 'info' : 'violet'}
                      />
                    </TableCell>
                    {canEdit ? (
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" onClick={() => openEdit(r)}>
                          <Pencil data-icon="inline-start" />
                          Edit
                        </Button>
                      </TableCell>
                    ) : null}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                <UserCog className="size-[18px]" />
              </span>
              <div className="flex flex-col gap-0.5">
                <CardTitle className="text-base">Delegation</CardTitle>
                <CardDescription>
                  Temporary approval authority while a manager is on leave.
                </CardDescription>
              </div>
            </div>
            {canEdit ? (
              <Dialog>
                <DialogTrigger
                  render={
                    <Button variant="outline" size="sm">
                      <Plus data-icon="inline-start" />
                      Add Delegation
                    </Button>
                  }
                />
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add delegation</DialogTitle>
                    <DialogDescription>
                      Assign an acting manager while the original is on leave.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-4 py-2">
                    <Field>
                      <FieldLabel>Employee on leave</FieldLabel>
                      <Select defaultValue={MANAGERS[0]}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {MANAGERS.map((m) => (
                              <SelectItem key={m} value={m}>
                                {m}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field>
                      <FieldLabel>Acting manager</FieldLabel>
                      <Select defaultValue={MANAGERS[1]}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {MANAGERS.map((m) => (
                              <SelectItem key={m} value={m}>
                                {m}
                              </SelectItem>
                            ))}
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
                  </div>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline">Cancel</Button>} />
                    <DialogClose
                      render={
                        <Button onClick={() => toast.success('Delegation added')}>
                          Add delegation
                        </Button>
                      }
                    />
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            ) : null}
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee On Leave</TableHead>
                <TableHead>Acting Manager</TableHead>
                <TableHead>From Date</TableHead>
                <TableHead>To Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {delegations.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-medium">{d.employee}</TableCell>
                  <TableCell>{d.acting}</TableCell>
                  <TableCell className="text-muted-foreground">{d.from}</TableCell>
                  <TableCell className="text-muted-foreground">{d.to}</TableCell>
                  <TableCell>
                    <StatusBadge
                      status={d.status}
                      tone={d.status === 'Active' ? 'success' : 'info'}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit slide-over (Administrators & HR Managers only) */}
      <Sheet open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit reporting line</SheetTitle>
            <SheetDescription>
              {editing ? `Update the direct manager and approval level for ${editing.employee}.` : ''}
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4">
            <Field>
              <FieldLabel>Direct Manager</FieldLabel>
              <Select value={draftManager} onValueChange={(v) => setDraftManager(v ?? '')}>
                <SelectTrigger>
                  <SelectValue placeholder="Select manager" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {MANAGERS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Approval Level</FieldLabel>
              <Select value={draftLevel} onValueChange={(v) => setDraftLevel(v as ApprovalLevel)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="1st">1st level</SelectItem>
                    <SelectItem value="2nd">2nd level</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <SheetFooter>
            <Button onClick={saveEdit}>Save changes</Button>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
