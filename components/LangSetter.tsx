'use client'

import { useEffect } from 'react'
import { useApp } from '@/context/AppContext'
import type { Lang } from '@/lib/translations'

/** Renders nothing — just syncs a server-resolved lang into AppContext on mount */
export function LangSetter({ lang }: { lang: Lang }) {
  const { setLang } = useApp()
  useEffect(() => {
    setLang(lang)
  }, [lang, setLang])
  return null
}
