export interface LeaveRequest {
  id: string
  name: string
  type: string
  from: string
  to: string
  days: number
  status: 'Pending' | 'Approved' | 'Rejected'
  reason: string
}

export interface EmployeeLeaveBalance {
  name: string
  department: string
  annual: number
  sick: number
  personal: number
  unpaid: number
  total: number
  used: number
}

export const leaveRequests: LeaveRequest[] = [
  {
    id: 'lr1',
    name: 'Alice Johnson',
    type: 'Annual',
    from: '2025-06-23',
    to: '2025-06-27',
    days: 5,
    status: 'Pending',
    reason: 'Summer vacation',
  },
  {
    id: 'lr2',
    name: 'Bob Smith',
    type: 'Sick',
    from: '2025-06-20',
    to: '2025-06-20',
    days: 1,
    status: 'Approved',
    reason: 'Medical appointment',
  },
  {
    id: 'lr3',
    name: 'Carol White',
    type: 'Annual',
    from: '2025-07-01',
    to: '2025-07-10',
    days: 10,
    status: 'Pending',
    reason: 'Holiday',
  },
  {
    id: 'lr4',
    name: 'David Brown',
    type: 'Personal',
    from: '2025-06-25',
    to: '2025-06-25',
    days: 1,
    status: 'Rejected',
    reason: 'Personal',
  },
  {
    id: 'lr5',
    name: 'Eva Martinez',
    type: 'Annual',
    from: '2025-06-30',
    to: '2025-07-04',
    days: 5,
    status: 'Approved',
    reason: 'Vacation',
  },
  {
    id: 'lr6',
    name: 'Frank Garcia',
    type: 'Sick',
    from: '2025-06-21',
    to: '2025-06-22',
    days: 2,
    status: 'Pending',
    reason: 'Flu',
  },
  {
    id: 'lr7',
    name: 'Grace Lee',
    type: 'Annual',
    from: '2025-07-15',
    to: '2025-07-20',
    days: 6,
    status: 'Pending',
    reason: 'Family visit',
  },
  {
    id: 'lr8',
    name: 'Henry Chen',
    type: 'Unpaid',
    from: '2025-08-01',
    to: '2025-08-05',
    days: 5,
    status: 'Approved',
    reason: 'Project work',
  },
]

export const leaveBalances = [
  { type: 'Annual', used: 5, total: 20 },
  { type: 'Sick', used: 2, total: 10 },
  { type: 'Personal', used: 1, total: 3 },
  { type: 'Unpaid', used: 0, total: 0 },
]

export const employeeLeaveBalances: EmployeeLeaveBalance[] = [
  {
    name: 'Alice Johnson',
    department: 'Engineering',
    annual: 15,
    sick: 8,
    personal: 2,
    unpaid: 0,
    total: 25,
    used: 5,
  },
  {
    name: 'Bob Smith',
    department: 'Engineering',
    annual: 18,
    sick: 9,
    personal: 3,
    unpaid: 0,
    total: 30,
    used: 2,
  },
  {
    name: 'Carol White',
    department: 'Design',
    annual: 12,
    sick: 7,
    personal: 2,
    unpaid: 0,
    total: 21,
    used: 3,
  },
  {
    name: 'David Brown',
    department: 'Design',
    annual: 20,
    sick: 10,
    personal: 3,
    unpaid: 0,
    total: 33,
    used: 8,
  },
  {
    name: 'Eva Martinez',
    department: 'Marketing',
    annual: 14,
    sick: 8,
    personal: 2,
    unpaid: 0,
    total: 24,
    used: 4,
  },
  {
    name: 'Frank Garcia',
    department: 'Marketing',
    annual: 16,
    sick: 8,
    personal: 2,
    unpaid: 0,
    total: 26,
    used: 6,
  },
  {
    name: 'Grace Lee',
    department: 'Sales',
    annual: 18,
    sick: 9,
    personal: 3,
    unpaid: 0,
    total: 30,
    used: 7,
  },
  {
    name: 'Henry Chen',
    department: 'Finance',
    annual: 10,
    sick: 6,
    personal: 1,
    unpaid: 5,
    total: 22,
    used: 5,
  },
]
