'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Lang } from '@/lib/translations'

export type Theme = 'blue' | 'indigo'
export type CardStyle = 'soft' | 'bold'

interface AppState {
  lang: Lang
  theme: Theme
  cardStyle: CardStyle
  setLang: (lang: Lang) => void
  setTheme: (theme: Theme) => void
  setCardStyle: (style: CardStyle) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({
  children,
  initialLang = 'en',
}: {
  children: ReactNode
  initialLang?: Lang
}) {
  const [lang, setLang]           = useState<Lang>(initialLang)
  const [theme, setTheme]         = useState<Theme>('blue')
  const [cardStyle, setCardStyle] = useState<CardStyle>('soft')

  return (
    <AppContext.Provider value={{ lang, theme, cardStyle, setLang, setTheme, setCardStyle }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
