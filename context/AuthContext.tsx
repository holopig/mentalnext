'use client'

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export interface AuthUser {
  id: string
  email: string
  name?: string
}

interface AuthState {
  user: AuthUser | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

const TOKEN_KEY = 'ml_token'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]     = useState<AuthUser | null>(null)
  const [token, setToken]   = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Restore session from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY)
    if (!stored) { setLoading(false); return }

    fetch('/api/users/me', {
      headers: { Authorization: `JWT ${stored}` },
    })
      .then(r => r.json())
      .then(data => {
        if (data?.user) {
          setUser({ id: data.user.id, email: data.user.email, name: data.user.name })
          setToken(stored)
        } else {
          localStorage.removeItem(TOKEN_KEY)
        }
      })
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false))
  }, [])

  async function login(email: string, password: string) {
    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()

      if (!res.ok) {
        return { ok: false, error: data?.errors?.[0]?.message ?? data?.message ?? 'Login failed' }
      }

      localStorage.setItem(TOKEN_KEY, data.token)
      setToken(data.token)
      setUser({ id: data.user.id, email: data.user.email, name: data.user.name })
      return { ok: true }
    } catch {
      return { ok: false, error: 'Network error' }
    }
  }

  async function logout() {
    try {
      await fetch('/api/users/logout', {
        method: 'POST',
        headers: token ? { Authorization: `JWT ${token}` } : {},
      })
    } catch {}
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
