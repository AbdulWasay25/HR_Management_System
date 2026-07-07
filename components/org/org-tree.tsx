'use client'

import { useState } from 'react'
import { ChevronDown, Users } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { initials, type OrgNode } from '@/lib/data'

const levelStyles: Record<OrgNode['level'], { ring: string; label: string; badge: string }> = {
  exec: { ring: 'border-l-[#7c3aed]', label: 'Executive', badge: 'bg-[#7c3aed]/10 text-[#7c3aed]' },
  lead: { ring: 'border-l-[#2563eb]', label: 'Leadership', badge: 'bg-[#2563eb]/10 text-[#2563eb]' },
  manager: { ring: 'border-l-[#0891b2]', label: 'Manager', badge: 'bg-[#0891b2]/10 text-[#0891b2]' },
  ic: { ring: 'border-l-[#16a34a]', label: 'Contributor', badge: 'bg-[#16a34a]/10 text-[#16a34a]' },
}

function NodeCard({
  node,
  collapsed,
  onToggle,
}: {
  node: OrgNode
  collapsed: boolean
  onToggle: () => void
}) {
  const s = levelStyles[node.level]
  const reportCount = node.reports?.length ?? 0

  return (
    <div
      className={cn(
        'flex w-60 flex-col gap-3 rounded-lg border border-l-4 bg-card p-4 shadow-sm',
        s.ring,
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar className="size-10 border">
          <AvatarFallback
            className="text-xs font-medium text-white"
            style={{ backgroundColor: node.avatarColor }}
          >
            {initials(node.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold leading-tight">{node.name}</span>
          <span className="truncate text-xs text-muted-foreground leading-tight">{node.role}</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Badge className={cn('border-0 text-[10px] font-medium', s.badge)}>{s.label}</Badge>
        {reportCount > 0 ? (
          <button
            type="button"
            onClick={onToggle}
            className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={collapsed ? 'Expand reports' : 'Collapse reports'}
          >
            <Users className="size-3" />
            {reportCount}
            <ChevronDown
              className={cn('size-3 transition-transform', collapsed && '-rotate-90')}
            />
          </button>
        ) : null}
      </div>
    </div>
  )
}

function TreeNode({ node }: { node: OrgNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const hasReports = (node.reports?.length ?? 0) > 0
  const showReports = hasReports && !collapsed

  return (
    <li className="flex flex-col items-center">
      <NodeCard node={node} collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      {showReports ? (
        <>
          {/* vertical connector down from parent */}
          <span className="h-6 w-px bg-border" aria-hidden />
          <ul className="org-children flex items-start justify-center">
            {node.reports!.map((child) => (
              <TreeNode key={child.id} node={child} />
            ))}
          </ul>
        </>
      ) : null}
    </li>
  )
}

export function OrgTree({ root }: { root: OrgNode }) {
  return (
    <div className="min-w-max">
      <ul className="flex justify-center">
        <TreeNode node={root} />
      </ul>
    </div>
  )
}
