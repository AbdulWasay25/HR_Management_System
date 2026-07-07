import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Crown, Star, TrendingUp, Users } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { MetricCard } from '@/components/metric-card'
import { StarRating } from '@/components/star-rating'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { teams, departments, getTeamById, initials, type TeamMember } from '@/lib/data'

export function generateStaticParams() {
  return teams.map((t) => ({ teamId: t.id }))
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ teamId: string }>
}) {
  const { teamId } = await params
  const team = getTeamById(teamId)
  if (!team) notFound()

  const department = departments.find((d) => d.id === team.departmentId)
  const leader = team.members.find((m) => m.name === team.leader)
  const others = team.members.filter((m) => m.name !== team.leader)
  const avgProgress = Math.round(
    team.members.reduce((sum, m) => sum + m.progress, 0) / (team.members.length || 1),
  )

  return (
    <div className="flex flex-col gap-6">
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2 w-fit text-muted-foreground"
        nativeButton={false}
        render={<Link href="/teams" />}
      >
        <ArrowLeft data-icon="inline-start" />
        Back to teams
      </Button>

      <PageHeader
        title={`${team.name} Team`}
        description={`${department?.name} · ${team.focus}`}
        action={<StarRating value={team.clientRating} count={team.reviewCount} size="md" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Client rating" value={team.clientRating.toFixed(1)} icon={Star} accent="warning" hint="From product feedback" />
        <MetricCard label="Client reviews" value={team.reviewCount} icon={Users} accent="info" />
        <MetricCard label="Team members" value={team.members.length} icon={Users} accent="violet" />
        <MetricCard label="Avg. progress" value={`${avgProgress}%`} icon={TrendingUp} accent="success" hint="Quarterly goals" />
      </div>

      {leader ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Team leader
          </h2>
          <Card className="gap-4 border-l-4 border-l-[#d97706] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="size-12 border">
                    <AvatarFallback
                      className="text-sm font-medium text-white"
                      style={{ backgroundColor: leader.avatarColor }}
                    >
                      {initials(leader.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#d97706] text-white">
                    <Crown className="size-3" />
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold leading-none">{leader.name}</span>
                    <Badge variant="secondary" className="text-[10px]">
                      {team.leaderRole}
                    </Badge>
                  </div>
                  <StarRating value={leader.rating} showValue size="sm" count={undefined} />
                </div>
              </div>
              <div className="flex w-full max-w-xs flex-col gap-1.5 sm:w-64">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Goal progress</span>
                  <span className="font-medium tabular-nums">{leader.progress}%</span>
                </div>
                <Progress value={leader.progress} />
              </div>
            </div>
          </Card>
        </section>
      ) : null}

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Team members ({others.length})
        </h2>
        {others.length === 0 ? (
          <Card className="items-center justify-center p-8 text-sm text-muted-foreground">
            This team has no additional members yet.
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {others.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <Card className="gap-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar className="size-10 border">
            <AvatarFallback
              className="text-xs font-medium text-white"
              style={{ backgroundColor: member.avatarColor }}
            >
              {initials(member.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium leading-tight">{member.name}</span>
            <span className="text-sm text-muted-foreground leading-tight">{member.role}</span>
          </div>
        </div>
        <StarRating value={member.rating} showValue size="sm" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Goal progress</span>
          <span className="font-medium tabular-nums">{member.progress}%</span>
        </div>
        <Progress value={member.progress} />
      </div>
    </Card>
  )
}
