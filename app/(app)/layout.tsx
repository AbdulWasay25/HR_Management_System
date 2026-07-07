import { AppShell } from '@/components/dashboard/app-shell'
import { RoleProvider } from '@/components/auth/role-provider'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleProvider>
      <AppShell>{children}</AppShell>
    </RoleProvider>
  )
}
