import {
  LayoutDashboard,
  Users,
  CalendarClock,
  Plane,
  Wallet,
  Network,
  Building2,
  FileBarChart,
  Settings,
  type LucideIcon,
} from 'lucide-react'
import type { Role } from '@/lib/roles'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  // Roles allowed to see this item in the navigation.
  roles: Role[]
  children?: { label: string; href: string }[]
}

const ALL: Role[] = ['Administrator', 'HR Manager', 'Department Manager', 'Employee']

export const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard, roles: ALL },
  {
    label: 'Employees',
    href: '/employees',
    icon: Users,
    roles: ['Administrator', 'HR Manager'],
    children: [
      { label: 'Directory', href: '/employees' },
      { label: 'Onboarding', href: '/employees/onboarding' },
      { label: 'Offboarding', href: '/employees/offboarding' },
    ],
  },
  { label: 'Attendance', href: '/attendance', icon: CalendarClock, roles: ALL },
  {
    label: 'Vacation Management',
    href: '/leaves',
    icon: Plane,
    roles: ALL,
    children: [
      { label: 'Vacation & Leaves', href: '/leaves' },
      { label: 'Holidays', href: '/holidays' },
    ],
  },
  {
    label: 'Salary & Payroll',
    href: '/payroll',
    icon: Wallet,
    roles: ['Administrator', 'HR Manager', 'Employee'],
  },
  {
    label: 'Teams & Departments',
    href: '/teams',
    icon: Network,
    roles: ['Administrator', 'HR Manager', 'Department Manager'],
  },
  {
    label: 'Organization',
    href: '/organization',
    icon: Building2,
    roles: ['Administrator', 'HR Manager', 'Department Manager'],
  },
  {
    label: 'Reports',
    href: '/reports',
    icon: FileBarChart,
    roles: ['Administrator', 'HR Manager', 'Department Manager'],
  },
  { label: 'Settings', href: '/settings', icon: Settings, roles: ['Administrator'] },
]

export function navItemsForRole(role: Role): NavItem[] {
  return navItems.filter((item) => item.roles.includes(role))
}

// A grouped section of nav items. `title` is optional — when omitted the
// section renders with no header (used for the single-group default layout).
export interface NavSection {
  title?: string
  items: NavItem[]
}

const byHref = (href: string) => {
  const item = navItems.find((i) => i.href === href)
  if (!item) throw new Error(`Unknown nav href: ${href}`)
  return item
}

// Returns the grouped sidebar layout for a role. Department Managers get a
// split view (personal self-service vs. team oversight); everyone else gets a
// single untitled section that wraps their existing flat nav (no visual change).
export function navSectionsForRole(role: Role): NavSection[] {
  if (role === 'Department Manager') {
    return [
      {
        title: 'My Space',
        items: [
          byHref('/'),
          byHref('/attendance'),
          byHref('/leaves'),
          byHref('/payroll'),
        ],
      },
      {
        title: 'Department Management',
        items: [byHref('/teams'), byHref('/organization'), byHref('/reports')],
      },
    ]
  }
  return [{ items: navItemsForRole(role) }]
}
