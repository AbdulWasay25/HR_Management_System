'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  type Role,
  type Permission,
  type RolePersona,
  ROLE_COOKIE,
  isRole,
  rolePersona,
  can as canFn,
} from '@/lib/roles'

interface RoleContextValue {
  role: Role
  persona: RolePersona
  setRole: (role: Role) => void
  signOut: () => void
  can: (permission: Permission) => boolean
}

const RoleContext = createContext<RoleContextValue | null>(null)

function readRoleCookie(): Role | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|; )${ROLE_COOKIE}=([^;]+)`))
  if (!match) return null
  const value = decodeURIComponent(match[1])
  return isRole(value) ? value : null
}

export function setRoleCookie(role: Role) {
  document.cookie = `${ROLE_COOKIE}=${encodeURIComponent(role)}; path=/; max-age=86400; samesite=lax`
}

export function clearRoleCookie() {
  document.cookie = `${ROLE_COOKIE}=; path=/; max-age=0; samesite=lax`
}

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [role, setRoleState] = useState<Role | null>(null)

  useEffect(() => {
    const stored = readRoleCookie()
    if (stored) {
      setRoleState(stored)
    } else {
      router.replace('/login')
    }
  }, [router])

  function setRole(next: Role) {
    setRoleCookie(next)
    setRoleState(next)
    // Redirect to dashboard immediately after role switch
    router.replace('/')
  }

  function signOut() {
    clearRoleCookie()
    setRoleState(null)
    router.replace('/login')
  }

  // While resolving the role (or redirecting unauthenticated users) render nothing.
  if (!role) return null

  return (
    <RoleContext.Provider
      value={{
        role,
        persona: rolePersona[role],
        setRole,
        signOut,
        can: (permission) => canFn(role, permission),
      }}
    >
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole must be used within a RoleProvider')
  return ctx
}
