export interface AttendanceLog {
  id: string
  name: string
  date: string
  checkIn: string
  checkOut?: string
  status: 'Present' | 'Late' | 'Absent'
  informed: boolean
}

export const attendanceLogs: AttendanceLog[] = [
  {
    id: 'a1',
    name: 'Alice Johnson',
    date: '2025-06-20',
    checkIn: '09:02',
    checkOut: '17:30',
    status: 'Late',
    informed: true,
  },
  {
    id: 'a2',
    name: 'Bob Smith',
    date: '2025-06-20',
    checkIn: '08:58',
    checkOut: '17:45',
    status: 'Present',
    informed: false,
  },
  {
    id: 'a3',
    name: 'Carol White',
    date: '2025-06-20',
    checkIn: '',
    checkOut: '',
    status: 'Absent',
    informed: true,
  },
  {
    id: 'a4',
    name: 'David Brown',
    date: '2025-06-20',
    checkIn: '09:00',
    checkOut: '17:30',
    status: 'Present',
    informed: false,
  },
  {
    id: 'a5',
    name: 'Eva Martinez',
    date: '2025-06-20',
    checkIn: '09:15',
    checkOut: '17:15',
    status: 'Late',
    informed: false,
  },
  {
    id: 'a6',
    name: 'Frank Garcia',
    date: '2025-06-20',
    checkIn: '08:45',
    checkOut: '17:00',
    status: 'Present',
    informed: false,
  },
  {
    id: 'a7',
    name: 'Grace Lee',
    date: '2025-06-20',
    checkIn: '',
    checkOut: '',
    status: 'Absent',
    informed: false,
  },
  {
    id: 'a8',
    name: 'Henry Chen',
    date: '2025-06-20',
    checkIn: '09:00',
    checkOut: '17:30',
    status: 'Present',
    informed: false,
  },
]
