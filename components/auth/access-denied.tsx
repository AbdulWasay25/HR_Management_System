'use client'

import Link from 'next/link'
import { ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useRole } from '@/components/auth/role-provider'

export function AccessDenied({ feature }: { feature?: string }) {
  const { role } = useRole()
  return (
    <Card className="mx-auto mt-10 max-w-lg">
      <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="size-7" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold">Access restricted</h2>
          <p className="text-sm text-muted-foreground text-pretty">
            Your role{' '}
            <span className="font-medium text-foreground">{role}</span> doesn&apos;t have permission to
            {feature ? ` ${feature}` : ' view this page'}.
          </p>
        </div>
        <Button nativeButton={false} render={<Link href="/" />}>
          Back to dashboard
        </Button>
      </CardContent>
    </Card>
  )
}
