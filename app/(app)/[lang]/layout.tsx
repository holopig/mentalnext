import type { ReactNode } from 'react'
import type { Lang } from '@/lib/translations'
import { LangSetter } from '@/components/LangSetter'

const VALID_LANGS: Lang[] = ['ru', 'es', 'fr']

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const validLang = VALID_LANGS.includes(lang as Lang) ? (lang as Lang) : 'en'

  return (
    <>
      <LangSetter lang={validLang} />
      {children}
    </>
  )
}
