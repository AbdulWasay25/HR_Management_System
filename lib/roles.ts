// Role-based access control for HRFlow.
// Defines the four roles, their permissions, and the persona shown when signed in.

export type Role = 'Administrator' | 'HR Manager' | 'Department Manager' | 'Employee'

export const ROLES: Role[] = ['Administrator', 'HR Manager', 'Department Manager', 'Employee']

export const ROLE_COOKIE = 'hrflow_role'

export function isRole(value: string): value is Role {
  return (ROLES as string[]).includes(value)
}

// Granular permissions mapped to the actions in the access matrix.
export type Permission =
  | 'system.config' // Global setup & system configuration
  | 'employees.manage' // Onboard & offboard employees
  | 'leaves.submit' // Submit a personal leave request
  | 'leaves.approve' // Approve / reject team leaves
  | 'attendance.self' // Check-in / check-out (self)
  | 'attendance.team' // Check & review team attendance logs
  | 'payroll.run' // Run payroll & adjust salary elements
  | 'payslips.viewAll' // Issue / view salary slips & statuses (everyone)
  | 'payslips.viewSelf' // View own salary slip only
  | 'reports.global' // View global system reports

const rolePermissions: Record<Role, Permission[]> = {
  Administrator: [
    'system.config',
    'employees.manage',
    'leaves.submit',
    'leaves.approve',
    'attendance.self',
    'attendance.team',
    'payroll.run',
    'payslips.viewAll',
    'payslips.viewSelf',
    'reports.global',
  ],
  'HR Manager': [
    'employees.manage',
    'leaves.submit',
    'attendance.self',
    'attendance.team',
    'payslips.viewAll',
    'payslips.viewSelf',
    'reports.global',
  ],
  'Department Manager': [
    'leaves.submit',
    'leaves.approve',
    'attendance.self',
    'attendance.team',
    'payslips.viewSelf',
    'reports.global',
  ],
  Employee: ['leaves.submit', 'attendance.self', 'payslips.viewSelf'],
}

export function can(role: Role, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false
}

export function permissionsFor(role: Role): Permission[] {
  return rolePermissions[role] ?? []
}

// Department Managers only see team data scoped to their own department.
export function isDepartmentScoped(role: Role): boolean {
  return role === 'Department Manager'
}

// The signed-in identity used for each role. Drives greetings, "self only"
// views, and the avatar in the top bar.
export interface RolePersona {
  name: string
  firstName: string
  title: string
  email: string
  initials: string
  department: string
  accent: string
}

export const rolePersona: Record<Role, RolePersona> = {
  Administrator: {
    name: 'Olivia Bennett',
    firstName: 'Olivia',
    title: 'Administrator',
    email: 'olivia.bennett@hrflow.io',
    initials: 'OB',
    department: 'Executive',
    accent: '#dc2626',
  },
  'HR Manager': {
    name: 'Aisha Khan',
    firstName: 'Aisha',
    title: 'HR Manager',
    email: 'aisha.khan@hrflow.io',
    initials: 'AK',
    department: 'People',
    accent: '#2563eb',
  },
  'Department Manager': {
    name: 'Sarah Chen',
    firstName: 'Sarah',
    title: 'Engineering Manager',
    email: 'sarah.chen@hrflow.io',
    initials: 'SC',
    department: 'Engineering',
    accent: '#0891b2',
  },
  Employee: {
    name: 'Tom Becker',
    firstName: 'Tom',
    title: 'Junior Engineer',
    email: 'tom.becker@hrflow.io',
    initials: 'TB',
    department: 'Engineering',
    accent: '#16a34a',
  },
}

// The access matrix exactly as defined in the permissions spec.
// `value` can be a plain permission or "self" for the salary-slip self-only case.
export interface MatrixRow {
  module: string
  action: string
  // Per-role access: true | false | 'self'
  access: Record<Role, boolean | 'self'>
}

export const accessMatrix: MatrixRow[] = [
  {
    module: 'System Admin',
    action: 'Global Setup & System Configuration',
    access: { Administrator: true, 'Department Manager': false, 'HR Manager': false, Employee: false },
  },
  {
    module: 'User Directory',
    action: 'Onboard & Offboard Employees',
    access: { Administrator: true, 'Department Manager': false, 'HR Manager': true, Employee: false },
  },
  {
    module: 'Vacation Mgmt',
    action: 'Submit a Personal Leave Request',
    access: { Administrator: true, 'Department Manager': true, 'HR Manager': true, Employee: true },
  },
  {
    module: 'Vacation Mgmt',
    action: 'Approve / Reject Team Leaves',
    access: { Administrator: true, 'Department Manager': true, 'HR Manager': false, Employee: false },
  },
  {
    module: 'Attendance',
    action: 'Check-in / Check-out (Self)',
    access: { Administrator: true, 'Department Manager': true, 'HR Manager': true, Employee: true },
  },
  {
    module: 'Attendance',
    action: 'Check & Review Team Attendance Logs',
    access: { Administrator: true, 'Department Manager': true, 'HR Manager': true, Employee: false },
  },
  {
    module: 'Compensation',
    action: 'Run Payroll & Adjust Salary Elements',
    access: { Administrator: true, 'Department Manager': false, 'HR Manager': false, Employee: false },
  },
  {
    module: 'Compensation',
    action: 'Issue / View Salary Slips & Statuses',
    access: { Administrator: true, 'Department Manager': false, 'HR Manager': true, Employee: 'self' },
  },
  {
    module: 'Analytics',
    action: 'View Global System Reports',
    access: { Administrator: true, 'Department Manager': true, 'HR Manager': true, Employee: false },
  },
]
