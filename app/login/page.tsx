'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Loader2, ShieldCheck, Users, Briefcase, User as UserIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel, FieldDescription } from '@/components/ui/field'
import { ROLES, rolePersona, type Role } from '@/lib/roles'
import { setRoleCookie } from '@/components/auth/role-provider'
import { cn } from '@/lib/utils'

const roleIcons: Record<Role, typeof ShieldCheck> = {
  Administrator: ShieldCheck,
  'HR Manager': Users,
  'Department Manager': Briefcase,
  Employee: UserIcon,
}

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<Role>('Administrator')
  const [email, setEmail] = useState(rolePersona['Administrator'].email)
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [loading, setLoading] = useState(false)

  function pickRole(next: Role) {
    setRole(next)
    // Prefill the demo identity for the chosen role.
    setEmail(rolePersona[next].email)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Password must be at least 6 characters.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setLoading(true)
    setRoleCookie(role)
    setTimeout(() => router.push('/'), 700)
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-gradient-to-br from-[#eff4ff] via-background to-[#f3eeff] p-4">
      <div className="flex w-full max-w-[440px] flex-col gap-6">
        <div className="flex flex-col items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
            HR
          </span>
          <div className="text-center">
            <h1 className="text-2xl font-semibold tracking-tight">HRFlow</h1>
            <p className="text-sm text-muted-foreground">Sign in to your workspace</p>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel>Sign in as</FieldLabel>
                  <div className="grid grid-cols-2 gap-2">
                    {ROLES.map((r) => {
                      const Icon = roleIcons[r]
                      const active = role === r
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => pickRole(r)}
                          aria-pressed={active}
                          className={cn(
                            'flex items-center gap-2 rounded-lg border p-3 text-left text-sm transition-colors',
                            active
                              ? 'border-primary bg-primary/5 ring-1 ring-primary'
                              : 'border-border hover:bg-muted',
                          )}
                        >
                          <span
                            className={cn(
                              'flex size-8 shrink-0 items-center justify-center rounded-md',
                              active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                            )}
                          >
                            <Icon className="size-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-medium leading-tight">{r}</span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {rolePersona[r].firstName}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <FieldDescription>
                    Each role lands on a dashboard with only its permitted features.
                  </FieldDescription>
                </Field>

                <Field data-invalid={!!errors.email}>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                    placeholder="you@company.com"
                  />
                  {errors.email && <FieldDescription className="text-destructive">{errors.email}</FieldDescription>}
                </Field>

                <Field data-invalid={!!errors.password}>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Link href="#" className="text-xs font-medium text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPw ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-invalid={!!errors.password}
                      placeholder="Enter your password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                    >
                      {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                  {errors.password && <FieldDescription className="text-destructive">{errors.password}</FieldDescription>}
                </Field>

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                  {loading && <Loader2 data-icon="inline-start" className="animate-spin" />}
                  {loading ? 'Signing in...' : `Sign in as ${role}`}
                </Button>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          {'© 2025 HRFlow. All rights reserved.'}
        </p>
      </div>
    </main>
  )
}
