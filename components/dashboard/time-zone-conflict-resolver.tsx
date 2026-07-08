'use client'

import { useMemo, useState } from 'react'
import { Clock3, Globe2, Sparkles } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { employees, initials, projectSchedules, type Employee } from '@/lib/data'

const HOURS = Array.from({ length: 24 }, (_, hour) => hour)

function offsetLabel(minutes: number) {
  const sign = minutes >= 0 ? '+' : '-'
  const abs = Math.abs(minutes)
  const hours = Math.floor(abs / 60)
  const mins = abs % 60
  return `UTC${sign}${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
}

function formatHour(hour: number) {
  return `${String((hour + 24) % 24).padStart(2, '0')}:00`
}

function localHourForUtc(utcHour: number, offsetMinutes: number) {
  return (utcHour + offsetMinutes / 60 + 24) % 24
}

function isWorkingHour(member: Employee, utcHour: number) {
  const localHour = localHourForUtc(utcHour, member.utcOffsetMinutes)
  return localHour >= member.workStart && localHour < member.workEnd
}

function findGoldenSegments(members: Employee[]) {
  const goldenHours = HOURS.filter((hour) => members.every((member) => isWorkingHour(member, hour)))
  const segments: Array<{ start: number; end: number }> = []

  goldenHours.forEach((hour) => {
    const current = segments[segments.length - 1]
    if (current && current.end === hour) {
      current.end = hour + 1
    } else {
      segments.push({ start: hour, end: hour + 1 })
    }
  })

  return segments
}

export function TimeZoneConflictResolver({ defaultProjectId }: { defaultProjectId?: string }) {
  const [projectId, setProjectId] = useState(defaultProjectId ?? projectSchedules[0]?.id ?? '')

  const selectedProject = projectSchedules.find((project) => project.id === projectId) ?? projectSchedules[0]
  const members = useMemo(
    () =>
      selectedProject.memberIds
        .map((id) => employees.find((employee) => employee.id === id))
        .filter((employee): employee is Employee => Boolean(employee)),
    [selectedProject.memberIds],
  )
  const goldenSegments = useMemo(() => findGoldenSegments(members), [members])
  const bestCoverage = useMemo(
    () => Math.max(...HOURS.map((hour) => members.filter((member) => isWorkingHour(member, hour)).length)),
    [members],
  )

  const primaryGolden = goldenSegments[0]

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Globe2 className="size-5" />
            </span>
            <div>
              <CardTitle>Time-Zone Conflict Resolver</CardTitle>
              <CardDescription>
                Find shared golden hours for hybrid and remote project teams.
              </CardDescription>
            </div>
          </div>

          <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
            Project
            <select
              value={selectedProject.id}
              onChange={(event) => setProjectId(event.target.value)}
              className="h-9 min-w-56 rounded-md border bg-background px-3 text-sm font-medium text-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/30"
            >
              {projectSchedules.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-medium">{selectedProject.focus}</p>
            <p className="text-xs text-muted-foreground">
              Profile time zones are converted to UTC so schedule conflicts are visible at a glance.
            </p>
          </div>
          <div
            className={cn(
              'flex items-center gap-2 rounded-lg border px-3 py-2 text-sm',
              primaryGolden ? 'bg-[#16a34a]/10 text-[#15803d]' : 'bg-[#d97706]/10 text-[#b45309]',
            )}
          >
            {primaryGolden ? <Sparkles className="size-4" /> : <Clock3 className="size-4" />}
            <span className="font-semibold">
              {primaryGolden
                ? `${formatHour(primaryGolden.start)}-${formatHour(primaryGolden.end)} UTC`
                : `${bestCoverage}/${members.length} people overlap`}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border">
          <div className="min-w-[860px]">
            <div className="grid grid-cols-[190px_repeat(24,minmax(24px,1fr))] border-b bg-muted/50">
              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Team member
              </div>
              {HOURS.map((hour) => {
                const golden = members.length > 0 && members.every((member) => isWorkingHour(member, hour))
                return (
                  <div
                    key={hour}
                    className={cn(
                      'border-l px-1 py-2 text-center text-[10px] font-medium tabular-nums text-muted-foreground',
                      golden && 'bg-[#16a34a]/15 text-[#15803d]',
                    )}
                  >
                    {hour % 3 === 0 ? formatHour(hour).slice(0, 2) : ''}
                  </div>
                )
              })}
            </div>

            {members.map((member) => (
              <div key={member.id} className="grid grid-cols-[190px_repeat(24,minmax(24px,1fr))] border-b last:border-b-0">
                <div className="flex min-w-0 items-center gap-2 px-3 py-2">
                  <Avatar className="size-8 border">
                    <AvatarFallback
                      className="text-xs font-medium"
                      style={{ backgroundColor: `${member.avatarColor}1a`, color: member.avatarColor }}
                    >
                      {initials(member.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{member.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {member.city} - {offsetLabel(member.utcOffsetMinutes)}
                    </p>
                  </div>
                </div>

                {HOURS.map((hour) => {
                  const active = isWorkingHour(member, hour)
                  const golden = active && members.every((item) => isWorkingHour(item, hour))
                  return (
                    <div key={hour} className="flex items-center border-l px-0.5">
                      <div
                        className={cn(
                          'h-7 w-full rounded-sm',
                          golden ? 'bg-[#16a34a]' : active ? 'bg-primary/45' : 'bg-muted',
                        )}
                        title={`${member.name}: ${formatHour(localHourForUtc(hour, member.utcOffsetMinutes))} local`}
                      />
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge className="border-0 bg-[#16a34a] text-white">Golden hour</Badge>
          <Badge variant="secondary">Local working time</Badge>
          <span className="text-xs text-muted-foreground">
            Standard working window: 09:00-17:00 from each employee profile.
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
