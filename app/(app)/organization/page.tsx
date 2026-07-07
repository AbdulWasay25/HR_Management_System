import dynamic from 'next/dynamic'
import { Building2, Users, Network, GitBranch } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { MetricCard } from '@/components/metric-card'
import { OrgTree } from '@/components/org/org-tree'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { orgChart, countOrgNodes, departments, employees } from '@/lib/data'

const ReportingStructure = dynamic(() => import('@/components/org/reporting-structure').then((m) => ({ default: m.ReportingStructure })), {
  loading: () => <div className="h-96 animate-pulse rounded-lg bg-muted" />,
  ssr: true,
})

export default function OrganizationPage() {
  const totalPeople = countOrgNodes(orgChart)
  const directReports = orgChart.reports?.length ?? 0

  const legend = [
    { label: 'Executive', color: '#7c3aed' },
    { label: 'Leadership', color: '#2563eb' },
    { label: 'Manager', color: '#0891b2' },
    { label: 'Contributor', color: '#16a34a' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Organization"
        description="Visualize the reporting hierarchy. Collapse a branch to focus on a team."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="People in org" value={totalPeople} icon={Users} accent="info" />
        <MetricCard label="Departments" value={departments.length} icon={Building2} accent="violet" />
        <MetricCard label="Direct reports to CEO" value={directReports} icon={GitBranch} accent="warning" />
        <MetricCard label="Total headcount" value={employees.length} icon={Network} accent="success" />
      </div>

      <Tabs defaultValue="orgchart">
        <TabsList>
          <TabsTrigger value="orgchart">Org Chart</TabsTrigger>
          <TabsTrigger value="structure">Reporting Structure</TabsTrigger>
        </TabsList>

        <TabsContent value="orgchart" className="mt-4">
          <Card className="gap-4 p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Reporting structure
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                {legend.map((l) => (
                  <div key={l.label} className="flex items-center gap-1.5">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: l.color }}
                      aria-hidden
                    />
                    <span className="text-xs text-muted-foreground">{l.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <ScrollArea className="w-full">
              <div className="px-2 py-4">
                <OrgTree root={orgChart} />
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </Card>
        </TabsContent>

        <TabsContent value="structure" className="mt-4">
          <ReportingStructure />
        </TabsContent>
      </Tabs>
    </div>
  )
}
