import type { Metadata } from 'next'
import { headers } from 'next/headers'
import '../globals.css'
import { Providers } from './Providers'
import type { Lang } from '@/lib/translations'

export const metadata: Metadata = {
  title: 'Mentalabs — know yourself better',
  description: 'A curated library of personality, career and cognition tests backed by research.',
}

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const heads = await headers()
  const pathname = heads.get('x-pathname') ?? '/'
  const m = pathname.match(/^\/(ru|es|fr)(?:\/|$)/)
  const initialLang: Lang = (m?.[1] as Lang) ?? 'en'

  return (
    <html lang={initialLang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers initialLang={initialLang}>{children}</Providers>
      </body>
    </html>
  )
}
