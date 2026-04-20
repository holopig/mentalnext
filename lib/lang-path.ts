import type { Lang } from './translations'

const NON_EN: Lang[] = ['ru', 'es', 'fr']

/** Remove any language prefix from a pathname */
export function stripLangPrefix(pathname: string): string {
  for (const l of NON_EN) {
    if (pathname === `/${l}`) return '/'
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1)
  }
  return pathname
}

/** Return pathname with the correct lang prefix (en = no prefix) */
export function addLangPrefix(pathname: string, lang: Lang): string {
  const clean = stripLangPrefix(pathname)
  if (lang === 'en') return clean
  return `/${lang}${clean === '/' ? '' : clean}`
}
