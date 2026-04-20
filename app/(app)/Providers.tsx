'use client'

import { AppProvider, useApp } from '@/context/AppContext'
import { AuthProvider } from '@/context/AuthContext'
import type { Lang } from '@/lib/translations'

function ThemedRoot({ children }: { children: React.ReactNode }) {
  const { theme } = useApp()
  return (
    <div data-theme={theme === 'indigo' ? 'indigo' : ''}>
      {children}
    </div>
  )
}

export function Providers({
  children,
  initialLang = 'en',
}: {
  children: React.ReactNode
  initialLang?: Lang
}) {
  return (
    <AuthProvider>
      <AppProvider initialLang={initialLang}>
        <ThemedRoot>{children}</ThemedRoot>
      </AppProvider>
    </AuthProvider>
  )
}
