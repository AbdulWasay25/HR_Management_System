'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { LogIn, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export function CheckInCard() {
  const [now, setNow] = useState<Date | null>(null)
  const [checkedIn, setCheckedIn] = useState(false)
  const [inTime, setInTime] = useState<string | null>(null)

  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const time = now
    ? now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : '--:--:--'
  const date = now
    ? now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    : ''

  function handleCheckIn() {
    setCheckedIn(true)
    const t = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    setInTime(t)
    toast.success('Checked in', { description: `Welcome! You checked in at ${t}.` })
  }

  function handleCheckOut() {
    setCheckedIn(false)
    toast.success('Checked out', { description: 'Have a great rest of your day.' })
  }

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
        <span className="card-label">Today · {date}</span>
        <span className="font-mono text-4xl font-bold tabular-nums">{time}</span>
        {checkedIn && inTime ? (
          <p className="text-sm text-success">Checked in at {inTime}</p>
        ) : (
          <p className="text-sm text-muted-foreground">You haven&apos;t checked in yet</p>
        )}
        {!checkedIn ? (
          <Button size="lg" className="w-full max-w-xs" onClick={handleCheckIn}>
            <LogIn data-icon="inline-start" />
            Check In
          </Button>
        ) : (
          <Button
            size="lg"
            variant="outline"
            className="w-full max-w-xs"
            onClick={handleCheckOut}
          >
            <LogOut data-icon="inline-start" />
            Check Out
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
