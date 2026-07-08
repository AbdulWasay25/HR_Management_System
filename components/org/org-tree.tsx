'use client'

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { ChevronDown, Maximize2, Users, ZoomIn, ZoomOut } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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

interface ViewTransform {
  x: number
  y: number
  scale: number
}

const MIN_SCALE = 0.35
const MAX_SCALE = 1.75

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

export function OrgTree({ root }: { root: OrgNode }) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const treeRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ pointerId: number; x: number; y: number } | null>(null)
  const [transform, setTransform] = useState<ViewTransform>({ x: 0, y: 0, scale: 1 })
  const [dragging, setDragging] = useState(false)
  const [hasUserMoved, setHasUserMoved] = useState(false)

  const fitToView = useCallback(() => {
    const viewport = viewportRef.current
    const tree = treeRef.current
    if (!viewport || !tree) return

    const viewportWidth = viewport.clientWidth
    const viewportHeight = viewport.clientHeight
    const treeWidth = tree.offsetWidth
    const treeHeight = tree.offsetHeight
    if (!viewportWidth || !viewportHeight || !treeWidth || !treeHeight) return

    const padding = 32
    const nextScale = clamp(
      Math.min((viewportWidth - padding) / treeWidth, (viewportHeight - padding) / treeHeight, 1),
      MIN_SCALE,
      MAX_SCALE,
    )

    setTransform({
      scale: nextScale,
      x: (viewportWidth - treeWidth * nextScale) / 2,
      y: (viewportHeight - treeHeight * nextScale) / 2,
    })
  }, [])

  useEffect(() => {
    if (!hasUserMoved) fitToView()

    const viewport = viewportRef.current
    const tree = treeRef.current
    if (!viewport || !tree) return

    const observer = new ResizeObserver(() => {
      if (!hasUserMoved) fitToView()
    })
    observer.observe(viewport)
    observer.observe(tree)

    return () => observer.disconnect()
  }, [fitToView, hasUserMoved])

  const zoomAt = useCallback((factor: number, originX?: number, originY?: number) => {
    const viewport = viewportRef.current
    if (!viewport) return

    const rect = viewport.getBoundingClientRect()
    const zoomX = originX ?? rect.width / 2
    const zoomY = originY ?? rect.height / 2

    setHasUserMoved(true)
    setTransform((current) => {
      const nextScale = clamp(current.scale * factor, MIN_SCALE, MAX_SCALE)
      const contentX = (zoomX - current.x) / current.scale
      const contentY = (zoomY - current.y) / current.scale

      return {
        scale: nextScale,
        x: zoomX - contentX * nextScale,
        y: zoomY - contentY * nextScale,
      }
    })
  }, [])

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    setHasUserMoved(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    dragRef.current = { ...drag, x: event.clientX, y: event.clientY }
    setTransform((current) => ({ ...current, x: current.x + dx, y: current.y + dy }))
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null
      setDragging(false)
    }
  }

  return (
    <div
      ref={viewportRef}
      className={cn(
        'relative h-[560px] overflow-hidden rounded-lg border bg-muted/20 touch-none select-none md:h-[620px]',
        dragging ? 'cursor-grabbing' : 'cursor-grab',
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onWheel={(event) => {
        event.preventDefault()
        const rect = event.currentTarget.getBoundingClientRect()
        zoomAt(event.deltaY < 0 ? 1.08 : 0.92, event.clientX - rect.left, event.clientY - rect.top)
      }}
    >
      <div
        className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-md border bg-card/95 p-1 shadow-sm"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => zoomAt(0.88)}
          aria-label="Zoom out"
        >
          <ZoomOut className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => zoomAt(1.12)}
          aria-label="Zoom in"
        >
          <ZoomIn className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => {
            setHasUserMoved(false)
            fitToView()
          }}
          aria-label="Fit chart"
        >
          <Maximize2 className="size-4" />
        </Button>
      </div>

      <div
        className="absolute left-0 top-0 origin-top-left will-change-transform"
        style={{ transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})` }}
      >
        <div ref={treeRef} className="inline-block p-6">
          <ul className="flex justify-center">
            <TreeNode node={root} />
          </ul>
        </div>
      </div>
    </div>
  )
}
