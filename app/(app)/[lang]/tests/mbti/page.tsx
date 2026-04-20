import MBTIClient from '../../../tests/mbti/MBTIClient'
import type { Lang } from '@/lib/translations'

const VALID_LANGS: Lang[] = ['ru', 'es', 'fr']

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const initialLang = VALID_LANGS.includes(lang as Lang) ? (lang as Lang) : 'en'
  return <MBTIClient initialLang={initialLang} />
}
