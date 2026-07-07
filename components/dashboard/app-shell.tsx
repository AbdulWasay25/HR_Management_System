'use client'

import { useState, useMemo, memo } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Bell,
  Search,
  PanelLeftClose,
  PanelLeft,
  LogOut,
  User,
  Settings as SettingsIcon,
  Repeat,
  Check,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { navSectionsForRole, type NavItem } from './nav-config'
import { useRole } from '@/components/auth/role-provider'
import { ROLES, rolePersona } from '@/lib/roles'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '@/components/ui/dropdown-menu'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(href)
}

function Logo({ collapsed }: { collapsed?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 px-1">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
        HR
      </span>
      {!collapsed && <span className="text-base font-semibold tracking-tight">HRFlow</span>}
    </Link>
  )
}

const NavLinkItem = memo(({ item, collapsed }: { item: NavItem; collapsed: boolean }) => {
  const pathname = usePathname()
  const active =
    isActive(pathname, item.href) ||
    (item.children?.some((c) => isActive(pathname, c.href)) ?? false)
  const link = (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
        collapsed && 'justify-center px-0',
        active
          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
          : 'text-foreground/70 hover:bg-muted hover:text-foreground',
      )}
    >
      <item.icon className="size-[18px] shrink-0" />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </Link>
  )

  return (
    <div className="flex flex-col gap-1">
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger render={link} />
          <TooltipContent side="right">{item.label}</TooltipContent>
        </Tooltip>
      ) : (
        link
      )}
      {!collapsed && item.children && active && (
        <div className="ml-9 flex flex-col gap-0.5 border-l pl-3">
          {item.children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className={cn(
                'rounded-md px-2 py-1.5 text-[13px] transition-colors',
                isActive(pathname, child.href)
                  ? 'font-medium text-primary'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
})

function SidebarLinks({ collapsed }: { collapsed: boolean }) {
  const { role } = useRole()
  const sections = useMemo(() => navSectionsForRole(role), [role])
  return (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
      {sections.map((section, i) => (
        <div key={section.title ?? `section-${i}`} className="flex flex-col gap-1">
          {section.title ? (
            collapsed ? (
              i > 0 ? <div className="mx-auto my-2 h-px w-8 bg-border" /> : null
            ) : (
              <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {section.title}
              </p>
            )
          ) : null}
          {section.items.map((item) => (
            <NavLinkItem key={item.label} item={item} collapsed={collapsed} />
          ))}
        </div>
      ))}
    </nav>
  )
}

function UserMenu() {
  const { persona, role, setRole, signOut } = useRole()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button className="flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Avatar className="size-9 border">
              <AvatarFallback
                className="text-sm font-medium"
                style={{ backgroundColor: `${persona.accent}1a`, color: persona.accent }}
              >
                {persona.initials}
              </AvatarFallback>
            </Avatar>
          </button>
        }
      />
      <DropdownMenuContent align="end" className="w-56">
        <div className="flex flex-col gap-1 px-1.5 py-1.5">
          <span className="text-sm font-medium">{persona.name}</span>
          <span className="text-xs font-normal text-muted-foreground">{persona.title}</span>
          <Badge
            className="mt-1 w-fit border-0 text-[10px]"
            style={{ backgroundColor: `${persona.accent}1a`, color: persona.accent }}
          >
            {role}
          </Badge>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User data-icon="inline-start" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon data-icon="inline-start" />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Repeat data-icon="inline-start" />
            Switch role
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-52">
            {ROLES.map((r) => {
              const p = rolePersona[r]
              const active = r === role
              return (
                <DropdownMenuItem key={r} onClick={() => setRole(r)}>
                  <Avatar className="size-6 border">
                    <AvatarFallback
                      className="text-[10px] font-medium"
                      style={{ backgroundColor: `${p.accent}1a`, color: p.accent }}
                    >
                      {p.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-sm leading-tight">{r}</span>
                    <span className="truncate text-xs text-muted-foreground">{p.name}</span>
                  </span>
                  {active && <Check data-icon="inline-end" className="ml-auto size-4 text-primary" />}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={signOut}>
          <LogOut data-icon="inline-start" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { role } = useRole()
  const mobileItems = navSectionsForRole(role)
    .flatMap((s) => s.items)
    .slice(0, 5)

  return (
    <div className="flex min-h-svh w-full">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 hidden flex-col border-r bg-sidebar transition-[width] duration-200 md:flex',
          collapsed ? 'w-[72px]' : 'w-60',
        )}
      >
        <div className="flex h-14 items-center border-b px-4">
          <Logo collapsed={collapsed} />
        </div>
        <SidebarLinks collapsed={collapsed} />
        <div className="border-t p-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed((c) => !c)}
            className={cn('w-full justify-start text-muted-foreground', collapsed && 'justify-center')}
          >
            {collapsed ? <PanelLeft /> : <PanelLeftClose data-icon="inline-start" />}
            {!collapsed && 'Collapse'}
          </Button>
        </div>
      </aside>

      {/* Main column */}
      <div className={cn('flex min-w-0 flex-1 flex-col transition-[padding] duration-200', collapsed ? 'md:pl-[72px]' : 'md:pl-60')}>
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-card/80 px-4 backdrop-blur-sm md:px-6">
          <div className="flex items-center gap-2 md:hidden">
            <Logo />
          </div>
          <div className="relative ml-auto hidden max-w-sm flex-1 md:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search employees, teams..." className="h-9 pl-9" />
          </div>
          <div className="ml-auto flex items-center gap-1 md:ml-2">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button variant="ghost" size="icon" className="relative rounded-full">
                    <Bell />
                    <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive" />
                  </Button>
                }
              />
              <TooltipContent>Notifications</TooltipContent>
            </Tooltip>
            <UserMenu />
          </div>
        </header>

        <main className="flex-1 p-4 pb-24 md:p-6">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t bg-card px-2 py-1.5 md:hidden">
        {mobileItems.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex flex-1 flex-col items-center gap-0.5 rounded-md px-1 py-1.5 text-[10px] font-medium',
                active ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              <item.icon className="size-5" />
              <span className="truncate">{item.label.split(' ')[0]}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
