// Mock data layer for HRFlow. In a real app this would come from a database/API.

export type EmployeeStatus = 'Active' | 'On Leave' | 'Absent' | 'Probation'

export interface Employee {
  id: string
  name: string
  email: string
  department: string
  team: string
  role: string
  status: EmployeeStatus
  joinDate: string
  city: string
  timeZone: string
  utcOffsetMinutes: number
  workStart: number
  workEnd: number
  avatarColor: string
}

export interface AttendanceLog {
  id: string
  name: string
  date: string
  checkIn: string | null
  checkOut: string | null
  status: 'Present' | 'Late' | 'Absent'
  informed?: boolean
}

export interface LeaveRequest {
  id: string
  name: string
  type: 'Annual' | 'Sick' | 'Personal' | 'Maternity' | 'Unpaid'
  from: string
  to: string
  days: number
  reason: string
  status: 'Pending' | 'Approved' | 'Rejected'
}

export interface Holiday {
  id: string
  name: string
  date: string
  type: 'Public' | 'Optional'
}

export interface Department {
  id: string
  name: string
  manager: string
  teamCount: number
  headcount: number
}

const colors = ['#2563eb', '#7c3aed', '#16a34a', '#d97706', '#dc2626', '#0891b2']

export function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export const employees: Employee[] = [
  { id: 'EMP-1042', name: 'Sarah Chen', email: 'sarah.chen@hrflow.io', department: 'Engineering', team: 'Platform', role: 'Senior Engineer', status: 'Active', joinDate: '2021-03-15', city: 'San Francisco', timeZone: 'America/Los_Angeles', utcOffsetMinutes: -420, workStart: 9, workEnd: 17, avatarColor: colors[0] },
  { id: 'EMP-1043', name: 'Marcus Reid', email: 'marcus.reid@hrflow.io', department: 'Design', team: 'Product Design', role: 'Lead Designer', status: 'Active', joinDate: '2020-07-01', city: 'London', timeZone: 'Europe/London', utcOffsetMinutes: 60, workStart: 9, workEnd: 17, avatarColor: colors[1] },
  { id: 'EMP-1044', name: 'Priya Nair', email: 'priya.nair@hrflow.io', department: 'Marketing', team: 'Growth', role: 'Marketing Manager', status: 'On Leave', joinDate: '2019-11-20', city: 'Dubai', timeZone: 'Asia/Dubai', utcOffsetMinutes: 240, workStart: 9, workEnd: 17, avatarColor: colors[2] },
  { id: 'EMP-1045', name: 'David Okafor', email: 'david.okafor@hrflow.io', department: 'Sales', team: 'Enterprise', role: 'Account Executive', status: 'Active', joinDate: '2022-01-10', city: 'New York', timeZone: 'America/New_York', utcOffsetMinutes: -240, workStart: 9, workEnd: 17, avatarColor: colors[3] },
  { id: 'EMP-1046', name: 'Elena Petrova', email: 'elena.petrova@hrflow.io', department: 'Engineering', team: 'Mobile', role: 'Engineer', status: 'Absent', joinDate: '2023-05-05', city: 'Berlin', timeZone: 'Europe/Berlin', utcOffsetMinutes: 120, workStart: 9, workEnd: 17, avatarColor: colors[4] },
  { id: 'EMP-1047', name: 'James Wright', email: 'james.wright@hrflow.io', department: 'Finance', team: 'Accounting', role: 'Financial Analyst', status: 'Active', joinDate: '2021-09-12', city: 'Toronto', timeZone: 'America/Toronto', utcOffsetMinutes: -240, workStart: 9, workEnd: 17, avatarColor: colors[5] },
  { id: 'EMP-1048', name: 'Aisha Khan', email: 'aisha.khan@hrflow.io', department: 'People', team: 'Recruiting', role: 'HR Specialist', status: 'Active', joinDate: '2020-02-28', city: 'Karachi', timeZone: 'Asia/Karachi', utcOffsetMinutes: 300, workStart: 9, workEnd: 17, avatarColor: colors[0] },
  { id: 'EMP-1049', name: 'Tom Becker', email: 'tom.becker@hrflow.io', department: 'Engineering', team: 'Platform', role: 'Junior Engineer', status: 'Probation', joinDate: '2024-08-01', city: 'Berlin', timeZone: 'Europe/Berlin', utcOffsetMinutes: 120, workStart: 9, workEnd: 17, avatarColor: colors[1] },
  { id: 'EMP-1050', name: 'Lucia Gomez', email: 'lucia.gomez@hrflow.io', department: 'Design', team: 'Brand', role: 'Designer', status: 'Active', joinDate: '2022-06-18', city: 'Madrid', timeZone: 'Europe/Madrid', utcOffsetMinutes: 120, workStart: 9, workEnd: 17, avatarColor: colors[2] },
  { id: 'EMP-1051', name: 'Noah Smith', email: 'noah.smith@hrflow.io', department: 'Sales', team: 'SMB', role: 'Sales Rep', status: 'On Leave', joinDate: '2023-03-30', city: 'Chicago', timeZone: 'America/Chicago', utcOffsetMinutes: -300, workStart: 9, workEnd: 17, avatarColor: colors[3] },
  { id: 'EMP-1052', name: 'Fatima Ali', email: 'fatima.ali@hrflow.io', department: 'Marketing', team: 'Content', role: 'Content Lead', status: 'Active', joinDate: '2021-12-02', city: 'Karachi', timeZone: 'Asia/Karachi', utcOffsetMinutes: 300, workStart: 9, workEnd: 17, avatarColor: colors[4] },
  { id: 'EMP-1053', name: 'Kenji Tanaka', email: 'kenji.tanaka@hrflow.io', department: 'Engineering', team: 'Mobile', role: 'Senior Engineer', status: 'Active', joinDate: '2019-04-22', city: 'Tokyo', timeZone: 'Asia/Tokyo', utcOffsetMinutes: 540, workStart: 9, workEnd: 17, avatarColor: colors[5] },
]

export interface ProjectSchedule {
  id: string
  name: string
  focus: string
  memberIds: string[]
}

export const projectSchedules: ProjectSchedule[] = [
  {
    id: 'people-launch',
    name: 'People Launch',
    focus: 'Policy rollout across People, Design, and Marketing',
    memberIds: ['EMP-1048', 'EMP-1043', 'EMP-1044', 'EMP-1052'],
  },
  {
    id: 'platform-launch',
    name: 'Platform Launch',
    focus: 'Engineering release coordination',
    memberIds: ['EMP-1042', 'EMP-1049', 'EMP-1046', 'EMP-1053'],
  },
  {
    id: 'revenue-sync',
    name: 'Revenue Sync',
    focus: 'Sales and marketing handoff planning',
    memberIds: ['EMP-1045', 'EMP-1051', 'EMP-1044', 'EMP-1052'],
  },
]

export const attendanceLogs: AttendanceLog[] = [
  { id: 'a1', name: 'Sarah Chen', date: '2025-06-22', checkIn: '08:52', checkOut: '17:30', status: 'Present' },
  { id: 'a2', name: 'Marcus Reid', date: '2025-06-22', checkIn: '09:14', checkOut: '18:02', status: 'Late' },
  { id: 'a3', name: 'David Okafor', date: '2025-06-22', checkIn: '08:45', checkOut: '17:15', status: 'Present' },
  { id: 'a4', name: 'Elena Petrova', date: '2025-06-22', checkIn: null, checkOut: null, status: 'Absent', informed: false },
  { id: 'a5', name: 'James Wright', date: '2025-06-22', checkIn: '09:31', checkOut: '17:50', status: 'Late' },
  { id: 'a6', name: 'Aisha Khan', date: '2025-06-22', checkIn: '08:30', checkOut: '17:00', status: 'Present' },
  { id: 'a7', name: 'Tom Becker', date: '2025-06-22', checkIn: null, checkOut: null, status: 'Absent', informed: true },
  { id: 'a8', name: 'Lucia Gomez', date: '2025-06-22', checkIn: '08:58', checkOut: '17:40', status: 'Present' },
  { id: 'a9', name: 'Kenji Tanaka', date: '2025-06-22', checkIn: '09:22', checkOut: '18:10', status: 'Late' },
  { id: 'a10', name: 'Fatima Ali', date: '2025-06-22', checkIn: '08:40', checkOut: '17:25', status: 'Present' },
]

export const leaveRequests: LeaveRequest[] = [
  { id: 'l1', name: 'Priya Nair', type: 'Annual', from: '2025-06-25', to: '2025-07-02', days: 6, reason: 'Family vacation abroad.', status: 'Pending' },
  { id: 'l2', name: 'Noah Smith', type: 'Sick', from: '2025-06-23', to: '2025-06-24', days: 2, reason: 'Flu recovery.', status: 'Pending' },
  { id: 'l3', name: 'Lucia Gomez', type: 'Personal', from: '2025-07-10', to: '2025-07-10', days: 1, reason: 'Personal appointment.', status: 'Pending' },
  { id: 'l4', name: 'Sarah Chen', type: 'Annual', from: '2025-05-12', to: '2025-05-16', days: 5, reason: 'Annual leave.', status: 'Approved' },
  { id: 'l5', name: 'David Okafor', type: 'Sick', from: '2025-04-02', to: '2025-04-03', days: 2, reason: 'Medical.', status: 'Rejected' },
  { id: 'l6', name: 'Kenji Tanaka', type: 'Personal', from: '2025-05-20', to: '2025-05-20', days: 1, reason: 'Moving house.', status: 'Approved' },
  { id: 'l7', name: 'Tom Becker', type: 'Annual', from: '2025-07-14', to: '2025-07-18', days: 5, reason: 'Summer break.', status: 'Pending' },
  { id: 'l8', name: 'Tom Becker', type: 'Sick', from: '2025-05-06', to: '2025-05-06', days: 1, reason: 'Doctor appointment.', status: 'Approved' },
]

export const leaveBalances = [
  { type: 'Annual', used: 8, total: 20 },
  { type: 'Sick', used: 3, total: 10 },
  { type: 'Personal', used: 2, total: 5 },
  { type: 'Unpaid', used: 0, total: 30 },
]

export interface EmployeeLeaveBalance {
  id: string
  name: string
  department: string
  total: number
  used: number
  pending: number
}

// Per-employee leave entitlement. remaining = total - used.
export const employeeLeaveBalances: EmployeeLeaveBalance[] = [
  { id: 'EMP-1042', name: 'Sarah Chen', department: 'Engineering', total: 35, used: 13, pending: 0 },
  { id: 'EMP-1043', name: 'Marcus Reid', department: 'Design', total: 35, used: 9, pending: 0 },
  { id: 'EMP-1044', name: 'Priya Nair', department: 'Marketing', total: 35, used: 18, pending: 6 },
  { id: 'EMP-1045', name: 'David Okafor', department: 'Sales', total: 35, used: 7, pending: 0 },
  { id: 'EMP-1046', name: 'Elena Petrova', department: 'Engineering', total: 30, used: 4, pending: 0 },
  { id: 'EMP-1047', name: 'James Wright', department: 'Finance', total: 35, used: 11, pending: 0 },
  { id: 'EMP-1048', name: 'Aisha Khan', department: 'People', total: 35, used: 16, pending: 0 },
  { id: 'EMP-1051', name: 'Noah Smith', department: 'Sales', total: 30, used: 5, pending: 2 },
  { id: 'EMP-1050', name: 'Lucia Gomez', department: 'Design', total: 35, used: 12, pending: 1 },
  { id: 'EMP-1053', name: 'Kenji Tanaka', department: 'Engineering', total: 35, used: 10, pending: 0 },
  { id: 'EMP-1049', name: 'Tom Becker', department: 'Engineering', total: 30, used: 6, pending: 5 },
]

export const holidays: Holiday[] = [
  { id: 'h1', name: "New Year's Day", date: '2025-01-01', type: 'Public' },
  { id: 'h2', name: 'Lunar New Year', date: '2025-01-29', type: 'Optional' },
  { id: 'h3', name: 'Good Friday', date: '2025-04-18', type: 'Public' },
  { id: 'h4', name: 'Labor Day', date: '2025-05-01', type: 'Public' },
  { id: 'h5', name: 'Independence Day', date: '2025-07-04', type: 'Public' },
  { id: 'h6', name: 'Summer Company Day', date: '2025-08-15', type: 'Optional' },
  { id: 'h7', name: 'Thanksgiving', date: '2025-11-27', type: 'Public' },
  { id: 'h8', name: 'Christmas Day', date: '2025-12-25', type: 'Public' },
  { id: 'h9', name: 'Boxing Day', date: '2025-12-26', type: 'Optional' },
]

export const departments: Department[] = [
  { id: 'd1', name: 'Engineering', manager: 'Sarah Chen', teamCount: 2, headcount: 4 },
  { id: 'd2', name: 'Design', manager: 'Marcus Reid', teamCount: 2, headcount: 2 },
  { id: 'd3', name: 'Marketing', manager: 'Priya Nair', teamCount: 2, headcount: 2 },
  { id: 'd4', name: 'Sales', manager: 'David Okafor', teamCount: 2, headcount: 2 },
  { id: 'd5', name: 'Finance', manager: 'James Wright', teamCount: 1, headcount: 1 },
  { id: 'd6', name: 'People', manager: 'Aisha Khan', teamCount: 1, headcount: 1 },
]

// Resolve an employee's department by name (built from the employee directory).
export function departmentOfEmployee(name: string): string | undefined {
  return employees.find((e) => e.name === name)?.department
}

// Look up a department record by its name.
export function getDepartmentByName(name: string): Department | undefined {
  return departments.find((d) => d.name === name)
}

export interface TeamMember {
  id: string
  name: string
  role: string
  // Individual quarterly goal completion (0-100).
  progress: number
  // Personal performance rating out of 5.
  rating: number
  avatarColor: string
}

export interface Team {
  id: string
  name: string
  departmentId: string
  // Product / focus area the team owns.
  focus: string
  leader: string
  leaderRole: string
  // Aggregate rating from client feedback on the team's product (out of 5).
  clientRating: number
  // Number of client reviews behind the rating.
  reviewCount: number
  members: TeamMember[]
}

export const teams: Team[] = [
  {
    id: 'platform',
    name: 'Platform',
    departmentId: 'd1',
    focus: 'Core API & Infrastructure',
    leader: 'Sarah Chen',
    leaderRole: 'Engineering Lead',
    clientRating: 4.7,
    reviewCount: 128,
    members: [
      { id: 'EMP-1042', name: 'Sarah Chen', role: 'Senior Engineer', progress: 92, rating: 4.8, avatarColor: colors[0] },
      { id: 'EMP-1049', name: 'Tom Becker', role: 'Junior Engineer', progress: 64, rating: 3.9, avatarColor: colors[1] },
      { id: 'EMP-2001', name: 'Ravi Menon', role: 'Backend Engineer', progress: 81, rating: 4.4, avatarColor: colors[2] },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile',
    departmentId: 'd1',
    focus: 'iOS & Android Apps',
    leader: 'Kenji Tanaka',
    leaderRole: 'Senior Engineer',
    clientRating: 4.5,
    reviewCount: 96,
    members: [
      { id: 'EMP-1053', name: 'Kenji Tanaka', role: 'Senior Engineer', progress: 88, rating: 4.6, avatarColor: colors[5] },
      { id: 'EMP-1046', name: 'Elena Petrova', role: 'Engineer', progress: 72, rating: 4.1, avatarColor: colors[4] },
    ],
  },
  {
    id: 'product-design',
    name: 'Product Design',
    departmentId: 'd2',
    focus: 'App UX & Design System',
    leader: 'Marcus Reid',
    leaderRole: 'Lead Designer',
    clientRating: 4.9,
    reviewCount: 74,
    members: [
      { id: 'EMP-1043', name: 'Marcus Reid', role: 'Lead Designer', progress: 95, rating: 4.9, avatarColor: colors[1] },
      { id: 'EMP-2002', name: 'Hana Yusuf', role: 'Product Designer', progress: 84, rating: 4.5, avatarColor: colors[3] },
    ],
  },
  {
    id: 'brand',
    name: 'Brand',
    departmentId: 'd2',
    focus: 'Visual Identity & Assets',
    leader: 'Lucia Gomez',
    leaderRole: 'Designer',
    clientRating: 4.3,
    reviewCount: 41,
    members: [
      { id: 'EMP-1050', name: 'Lucia Gomez', role: 'Designer', progress: 78, rating: 4.2, avatarColor: colors[2] },
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    departmentId: 'd3',
    focus: 'Acquisition & Campaigns',
    leader: 'Priya Nair',
    leaderRole: 'Marketing Manager',
    clientRating: 4.2,
    reviewCount: 58,
    members: [
      { id: 'EMP-1044', name: 'Priya Nair', role: 'Marketing Manager', progress: 69, rating: 4.0, avatarColor: colors[2] },
      { id: 'EMP-2003', name: 'Diego Santos', role: 'Growth Marketer', progress: 75, rating: 4.3, avatarColor: colors[0] },
    ],
  },
  {
    id: 'content',
    name: 'Content',
    departmentId: 'd3',
    focus: 'Editorial & SEO',
    leader: 'Fatima Ali',
    leaderRole: 'Content Lead',
    clientRating: 4.6,
    reviewCount: 47,
    members: [
      { id: 'EMP-1052', name: 'Fatima Ali', role: 'Content Lead', progress: 90, rating: 4.7, avatarColor: colors[4] },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    departmentId: 'd4',
    focus: 'Large Accounts',
    leader: 'David Okafor',
    leaderRole: 'Account Executive',
    clientRating: 4.4,
    reviewCount: 63,
    members: [
      { id: 'EMP-1045', name: 'David Okafor', role: 'Account Executive', progress: 86, rating: 4.5, avatarColor: colors[3] },
    ],
  },
  {
    id: 'smb',
    name: 'SMB',
    departmentId: 'd4',
    focus: 'Small & Mid-Market',
    leader: 'Noah Smith',
    leaderRole: 'Sales Rep',
    clientRating: 4.0,
    reviewCount: 52,
    members: [
      { id: 'EMP-1051', name: 'Noah Smith', role: 'Sales Rep', progress: 58, rating: 3.8, avatarColor: colors[3] },
    ],
  },
  {
    id: 'accounting',
    name: 'Accounting',
    departmentId: 'd5',
    focus: 'Billing & Reporting',
    leader: 'James Wright',
    leaderRole: 'Financial Analyst',
    clientRating: 4.5,
    reviewCount: 29,
    members: [
      { id: 'EMP-1047', name: 'James Wright', role: 'Financial Analyst', progress: 83, rating: 4.4, avatarColor: colors[5] },
    ],
  },
  {
    id: 'recruiting',
    name: 'Recruiting',
    departmentId: 'd6',
    focus: 'Talent Acquisition',
    leader: 'Aisha Khan',
    leaderRole: 'HR Specialist',
    clientRating: 4.6,
    reviewCount: 33,
    members: [
      { id: 'EMP-1048', name: 'Aisha Khan', role: 'HR Specialist', progress: 91, rating: 4.6, avatarColor: colors[0] },
    ],
  },
]

export function getTeamById(id: string) {
  return teams.find((t) => t.id === id)
}

export function getTeamsByDepartment(departmentId: string) {
  return teams.filter((t) => t.departmentId === departmentId)
}

export const salaryComponents = [
  { id: 's1', name: 'Basic Salary', type: 'Earning', amount: 5000, taxable: true },
  { id: 's2', name: 'House Rent Allowance', type: 'Earning', amount: 1500, taxable: true },
  { id: 's3', name: 'Transport Allowance', type: 'Earning', amount: 400, taxable: false },
  { id: 's4', name: 'Performance Bonus', type: 'Earning', amount: 800, taxable: true },
  { id: 's5', name: 'Meal Allowance', type: 'Earning', amount: 250, taxable: false },
]

export const deductions = [
  { id: 'de1', name: 'Income Tax', amount: 920, type: 'Statutory' },
  { id: 'de2', name: 'Health Insurance', amount: 180, type: 'Benefit' },
  { id: 'de3', name: 'Retirement (401k)', amount: 350, type: 'Benefit' },
  { id: 'de4', name: 'Social Security', amount: 240, type: 'Statutory' },
]

export type PayrollStatus = 'Paid' | 'Processing' | 'Pending'

export interface PayrollRecord {
  id: string
  employeeId: string
  name: string
  role: string
  department: string
  payPeriod: string
  basic: number
  allowances: number
  bonus: number
  deductions: number
  status: PayrollStatus
}

// Per-employee payroll run for the current period.
// gross = basic + allowances + bonus | net = gross - deductions
export const payrollRecords: PayrollRecord[] = [
  { id: 'pay-1042', employeeId: 'EMP-1042', name: 'Sarah Chen', role: 'Senior Engineer', department: 'Engineering', payPeriod: 'June 2025', basic: 7200, allowances: 2100, bonus: 1200, deductions: 2480, status: 'Paid' },
  { id: 'pay-1043', employeeId: 'EMP-1043', name: 'Marcus Reid', role: 'Lead Designer', department: 'Design', payPeriod: 'June 2025', basic: 6800, allowances: 1900, bonus: 900, deductions: 2210, status: 'Paid' },
  { id: 'pay-1044', employeeId: 'EMP-1044', name: 'Priya Nair', role: 'Marketing Manager', department: 'Marketing', payPeriod: 'June 2025', basic: 6200, allowances: 1700, bonus: 600, deductions: 1980, status: 'Processing' },
  { id: 'pay-1045', employeeId: 'EMP-1045', name: 'David Okafor', role: 'Account Executive', department: 'Sales', payPeriod: 'June 2025', basic: 5400, allowances: 1500, bonus: 2200, deductions: 2050, status: 'Paid' },
  { id: 'pay-1046', employeeId: 'EMP-1046', name: 'Elena Petrova', role: 'Engineer', department: 'Engineering', payPeriod: 'June 2025', basic: 5600, allowances: 1500, bonus: 500, deductions: 1690, status: 'Pending' },
  { id: 'pay-1047', employeeId: 'EMP-1047', name: 'James Wright', role: 'Financial Analyst', department: 'Finance', payPeriod: 'June 2025', basic: 5800, allowances: 1600, bonus: 700, deductions: 1820, status: 'Paid' },
  { id: 'pay-1048', employeeId: 'EMP-1048', name: 'Aisha Khan', role: 'HR Specialist', department: 'People', payPeriod: 'June 2025', basic: 5200, allowances: 1400, bonus: 500, deductions: 1560, status: 'Processing' },
  { id: 'pay-1050', employeeId: 'EMP-1050', name: 'Lucia Gomez', role: 'Designer', department: 'Design', payPeriod: 'June 2025', basic: 5000, allowances: 1300, bonus: 450, deductions: 1480, status: 'Paid' },
  { id: 'pay-1051', employeeId: 'EMP-1051', name: 'Noah Smith', role: 'Sales Rep', department: 'Sales', payPeriod: 'June 2025', basic: 4600, allowances: 1200, bonus: 1500, deductions: 1640, status: 'Pending' },
  { id: 'pay-1053', employeeId: 'EMP-1053', name: 'Kenji Tanaka', role: 'Senior Engineer', department: 'Engineering', payPeriod: 'June 2025', basic: 7000, allowances: 2000, bonus: 1000, deductions: 2390, status: 'Paid' },
  { id: 'pay-1049', employeeId: 'EMP-1049', name: 'Tom Becker', role: 'Junior Engineer', department: 'Engineering', payPeriod: 'June 2025', basic: 4200, allowances: 1100, bonus: 300, deductions: 1280, status: 'Paid' },
]

export interface OrgNode {
  id: string
  name: string
  role: string
  // Organizational level used for styling: exec, lead, manager, ic.
  level: 'exec' | 'lead' | 'manager' | 'ic'
  avatarColor: string
  reports?: OrgNode[]
}

// Reporting hierarchy / org chart. Top node reports to no one.
export const orgChart: OrgNode = {
  id: 'EMP-1000',
  name: 'Olivia Bennett',
  role: 'Chief Executive Officer',
  level: 'exec',
  avatarColor: colors[1],
  reports: [
    {
      id: 'EMP-1042',
      name: 'Sarah Chen',
      role: 'VP of Engineering',
      level: 'lead',
      avatarColor: colors[0],
      reports: [
        {
          id: 'EMP-1053',
          name: 'Kenji Tanaka',
          role: 'Mobile Team Lead',
          level: 'manager',
          avatarColor: colors[5],
          reports: [
            { id: 'EMP-1046', name: 'Elena Petrova', role: 'Engineer', level: 'ic', avatarColor: colors[4] },
          ],
        },
        {
          id: 'EMP-2001',
          name: 'Ravi Menon',
          role: 'Platform Team Lead',
          level: 'manager',
          avatarColor: colors[2],
          reports: [
            { id: 'EMP-1049', name: 'Tom Becker', role: 'Junior Engineer', level: 'ic', avatarColor: colors[1] },
          ],
        },
      ],
    },
    {
      id: 'EMP-1043',
      name: 'Marcus Reid',
      role: 'Head of Design',
      level: 'lead',
      avatarColor: colors[1],
      reports: [
        { id: 'EMP-2002', name: 'Hana Yusuf', role: 'Product Designer', level: 'ic', avatarColor: colors[3] },
        { id: 'EMP-1050', name: 'Lucia Gomez', role: 'Brand Designer', level: 'ic', avatarColor: colors[2] },
      ],
    },
    {
      id: 'EMP-1044',
      name: 'Priya Nair',
      role: 'Head of Marketing',
      level: 'lead',
      avatarColor: colors[2],
      reports: [
        { id: 'EMP-2003', name: 'Diego Santos', role: 'Growth Marketer', level: 'ic', avatarColor: colors[0] },
        { id: 'EMP-1052', name: 'Fatima Ali', role: 'Content Lead', level: 'ic', avatarColor: colors[4] },
      ],
    },
    {
      id: 'EMP-1045',
      name: 'David Okafor',
      role: 'Head of Sales',
      level: 'lead',
      avatarColor: colors[3],
      reports: [
        { id: 'EMP-1051', name: 'Noah Smith', role: 'Sales Rep', level: 'ic', avatarColor: colors[3] },
      ],
    },
    {
      id: 'EMP-1048',
      name: 'Aisha Khan',
      role: 'Head of People',
      level: 'lead',
      avatarColor: colors[0],
      reports: [
        { id: 'EMP-1047', name: 'James Wright', role: 'Financial Analyst', level: 'ic', avatarColor: colors[5] },
      ],
    },
  ],
}

export function countOrgNodes(node: OrgNode): number {
  return 1 + (node.reports?.reduce((sum, r) => sum + countOrgNodes(r), 0) ?? 0)
}

export const dashboardMetrics = {
  present: 9,
  absent: 2,
  onLeave: 2,
  headcount: employees.length,
}

export const attendanceTrend = [
  { day: 'Mon', present: 11, absent: 1 },
  { day: 'Tue', present: 10, absent: 2 },
  { day: 'Wed', present: 12, absent: 0 },
  { day: 'Thu', present: 9, absent: 3 },
  { day: 'Fri', present: 9, absent: 2 },
]
