'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { UserPlus, Download } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatusBadge } from '@/components/status-badge'
import { DataTable, type Column } from '@/components/data-table'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useRole } from '@/components/auth/role-provider'
import { AccessDenied } from '@/components/auth/access-denied'
import { employees, initials, type Employee } from '@/lib/data'

export default function EmployeesPage() {
  const { can } = useRole()
  const [dept, setDept] = useState('all')

  const departments = useMemo(
    () => ['all', ...Array.from(new Set(employees.map((e) => e.department)))],
    [],
  )

  const rows = useMemo(
    () => (dept === 'all' ? employees : employees.filter((e) => e.department === dept)),
    [dept],
  )

  const columns: Column<Employee>[] = [
    {
      key: 'name',
      header: 'Employee',
      sortable: true,
      cell: (e) => (
        <div className="flex items-center gap-3">
          <Avatar className="size-9 border">
            <AvatarFallback
              className="text-xs font-medium text-white"
              style={{ backgroundColor: e.avatarColor }}
            >
              {initials(e.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-foreground">{e.name}</span>
            <span className="text-sm text-muted-foreground">{e.email}</span>
          </div>
        </div>
      ),
    },
    { key: 'id', header: 'ID', sortable: true, cell: (e) => <span className="text-muted-foreground">{e.id}</span> },
    { key: 'department', header: 'Department', sortable: true },
    { key: 'role', header: 'Role', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (e) => <StatusBadge status={e.status} /> },
    {
      key: 'joinDate',
      header: 'Joined',
      sortable: true,
      cell: (e) => <span className="text-muted-foreground">{e.joinDate}</span>,
    },
  ]

  if (!can('employees.manage')) {
    return <AccessDenied feature="manage the employee directory" />
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Employees"
        description="Your complete people directory across all departments."
        action={
          <>
            <Button variant="outline">
              <Download data-icon="inline-start" />
              Export
            </Button>
            <Button nativeButton={false} render={<Link href="/employees/onboarding" />}>
              <UserPlus data-icon="inline-start" />
              Add employee
            </Button>
          </>
        }
      />

      <DataTable
        data={rows}
        columns={columns}
        searchKeys={['name', 'email', 'id', 'role']}
        searchPlaceholder="Search by name, email, ID..."
        toolbar={
          <Select value={dept} onValueChange={setDept}>
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {departments.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d === 'all' ? 'All departments' : d}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        }
      />
    </div>
  )
}
