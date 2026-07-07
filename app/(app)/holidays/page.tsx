'use client'

import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Plus, CalendarDays } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { holidays as initialHolidays, type Holiday } from '@/lib/data'

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function formatDate(date: string) {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export default function HolidaysPage() {
  const [holidays] = useState<Holiday[]>(initialHolidays)

  const upcoming = useMemo(
    () => holidays.filter((h) => new Date(h.date) >= new Date('2025-06-22')),
    [holidays],
  )

  const byMonth = useMemo(() => {
    return holidays.reduce<Record<number, Holiday[]>>((acc, h) => {
      const m = new Date(h.date).getMonth()
      acc[m] = acc[m] ? [...acc[m], h] : [h]
      return acc
    }, {})
  }, [holidays])

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Holidays"
        description="Company-wide public and optional holidays for 2025."
      >
        <Dialog>
          <DialogTrigger
            render={
              <Button>
                <Plus data-icon="inline-start" />
                Add holiday
              </Button>
            }
          />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add holiday</DialogTitle>
              <DialogDescription>Create a new company holiday entry.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 py-2">
              <Field>
                <FieldLabel>Holiday name</FieldLabel>
                <Input placeholder="e.g. Founders Day" />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel>Date</FieldLabel>
                  <Input type="date" />
                </Field>
                <Field>
                  <FieldLabel>Type</FieldLabel>
                  <Select defaultValue="Public">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="Public">Public</SelectItem>
                        <SelectItem value="Optional">Optional</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <DialogClose render={<Button onClick={() => toast.success('Holiday added')}>Save</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Holiday calendar</CardTitle>
            <CardDescription>{holidays.length} holidays scheduled this year</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            {Object.entries(byMonth).map(([month, items]) => (
              <div key={month} className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-muted-foreground">{monthNames[Number(month)]}</h3>
                <div className="flex flex-col gap-2">
                  {items.map((h) => {
                    const d = new Date(h.date)
                    return (
                      <div
                        key={h.id}
                        className="flex items-center gap-4 rounded-lg border bg-card p-3"
                      >
                        <div className="flex size-12 flex-col items-center justify-center rounded-md bg-primary/10 text-primary">
                          <span className="text-lg font-bold leading-none">{d.getDate()}</span>
                          <span className="text-[10px] uppercase">{monthNames[d.getMonth()].slice(0, 3)}</span>
                        </div>
                        <div className="flex flex-1 flex-col">
                          <span className="font-medium">{h.name}</span>
                          <span className="text-sm text-muted-foreground">{formatDate(h.date)}</span>
                        </div>
                        <Badge variant={h.type === 'Public' ? 'default' : 'secondary'}>{h.type}</Badge>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CalendarDays className="size-4 text-primary" />
                Upcoming
              </CardTitle>
              <CardDescription>Next holidays on the calendar</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {upcoming.slice(0, 5).map((h) => (
                <div key={h.id} className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{h.name}</span>
                    <span className="text-xs text-muted-foreground">{formatDate(h.date)}</span>
                  </div>
                  <Badge variant={h.type === 'Public' ? 'default' : 'secondary'}>{h.type}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Public holidays</span>
                <span className="font-medium">{holidays.filter((h) => h.type === 'Public').length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Optional holidays</span>
                <span className="font-medium">{holidays.filter((h) => h.type === 'Optional').length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Remaining this year</span>
                <span className="font-medium">{upcoming.length}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
