import Link from 'next/link'
import { cookies } from 'next/headers'
import { Network, Users, Star, ChevronRight } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { MetricCard } from '@/components/metric-card'
import { StarRating } from '@/components/star-rating'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ROLE_COOKIE, isRole, isDepartmentScoped, rolePersona } from '@/lib/roles'
import {
  departments,
  getTeamsByDepartment,
  getDepartmentByName,
  initials,
  type Department,
} from '@/lib/data'

export default async function TeamsPage() {
  const cookieStore = await cookies()
  const roleValue = cookieStore.get(ROLE_COOKIE)?.value
  const role = roleValue && isRole(roleValue) ? roleValue : 'Administrator'

  // Department Managers only see their own department.
  let visibleDepartments: Department[] = departments
  if (isDepartmentScoped(role)) {
    const own = getDepartmentByName(rolePersona[role].department)
    visibleDepartments = own ? [own] : []
  }

  const visibleTeams = visibleDepartments.flatMap((d) => getTeamsByDepartment(d.id))
  const totalTeams = visibleTeams.length
  const totalMembers = visibleTeams.reduce((sum, t) => sum + t.members.length, 0)
  const avgRating =
    visibleTeams.reduce((sum, t) => sum + t.clientRating, 0) / (visibleTeams.length || 1)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Teams & Departments"
        description="Browse departments and their teams. Select a team to view its leader and members."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Departments" value={visibleDepartments.length} icon={Network} accent="info" />
        <MetricCard label="Teams" value={totalTeams} icon={Users} accent="violet" />
        <MetricCard label="Team members" value={totalMembers} icon={Users} accent="success" />
        <MetricCard
          label="Avg. client rating"
          value={avgRating.toFixed(1)}
          icon={Star}
          accent="warning"
          hint="Across all teams"
        />
      </div>

      <div className="flex flex-col gap-6">
        {visibleDepartments.map((dept) => {
          const deptTeams = getTeamsByDepartment(dept.id)
          return (
            <section key={dept.id} className="flex flex-col gap-4">
              <div className="flex flex-col gap-3 rounded-lg border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#2563eb]/10">
                    <Network className="size-5 text-[#2563eb]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-base font-semibold leading-none">{dept.name}</h2>
                    <p className="text-sm text-muted-foreground">
                      {deptTeams.length} {deptTeams.length === 1 ? 'team' : 'teams'} ·{' '}
                      {dept.headcount} people
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:pl-4">
                  <Avatar className="size-9 border">
                    <AvatarFallback className="bg-[#7c3aed] text-xs font-medium text-white">
                      {initials(dept.manager)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">Department manager</span>
                    <span className="text-sm font-medium">{dept.manager}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {deptTeams.map((team) => (
                  <Link key={team.id} href={`/teams/${team.id}`} className="group">
                    <Card className="h-full gap-4 p-5 transition-colors hover:border-[#2563eb]/50 hover:bg-muted/40">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-col gap-1">
                          <span className="font-semibold leading-none">{team.name}</span>
                          <span className="text-sm text-muted-foreground">{team.focus}</span>
                        </div>
                        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                      </div>

                      <StarRating value={team.clientRating} count={team.reviewCount} />

                      <div className="flex items-center justify-between border-t pt-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="size-7 border">
                            <AvatarFallback
                              className="text-[10px] font-medium text-white"
                              style={{ backgroundColor: team.members[0]?.avatarColor }}
                            >
                              {initials(team.leader)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="text-xs font-medium leading-tight">{team.leader}</span>
                            <span className="text-[11px] text-muted-foreground leading-tight">
                              Team leader
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {team.members.length} {team.members.length === 1 ? 'member' : 'members'}
                        </span>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
