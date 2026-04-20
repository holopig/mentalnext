'use client'

import { useApp } from '@/context/AppContext'
import { useAuth } from '@/context/AuthContext'
import { t } from '@/lib/translations'
import type { Lang } from '@/lib/translations'
import { LogoIcon } from './Icons'
import { usePathname } from 'next/navigation'
import { stripLangPrefix, addLangPrefix } from '@/lib/lang-path'

const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'es', label: 'ES' },
  { code: 'fr', label: 'FR' },
]

export default function Nav() {
  const { lang } = useApp()
  const { user, logout } = useAuth()
  const pathname = usePathname()

  const cleanPath = stripLangPrefix(pathname)

  function handleLangSwitch(code: Lang) {
    window.location.href = addLangPrefix(cleanPath, code)
  }

  async function handleLogout() {
    await logout()
    window.location.href = addLangPrefix('/', lang)
  }

  return (
    <div className="wrap">
      <nav className="nav">
        <a className="logo" href={addLangPrefix('/', lang)}>
          <span className="logo-mark"><LogoIcon /></span>
          <span>Mentalabs</span>
        </a>

        <div className="nav-links">
          <a href={addLangPrefix('/', lang)}         className={cleanPath === '/'         ? 'active' : ''}>{t('home', lang)}</a>
          <a href={addLangPrefix('/about', lang)}   className={cleanPath === '/about'    ? 'active' : ''}>{t('aboutUs', lang)}</a>
          <a href="#"                                                                                     >{t('library', lang)}</a>
          <a href={addLangPrefix('/pricing', lang)} className={cleanPath === '/pricing'  ? 'active' : ''}>{t('pricing', lang)}</a>
          <a href={addLangPrefix('/contacts', lang)} className={cleanPath === '/contacts' ? 'active' : ''}>{t('contactUs', lang)}</a>
        </div>

        <div className="nav-right">
          <div className="lang-toggle">
            <select
              className="lang-select"
              value={lang}
              onChange={e => handleLangSwitch(e.target.value as Lang)}
            >
              {LANGS.map(({ code, label }) => (
                <option key={code} value={code}>{label}</option>
              ))}
            </select>
          </div>

          {user ? (
            <div className="nav-user">
              <span className="nav-user-name">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                {user.name || user.email}
              </span>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                {t('logout', lang)}
              </button>
            </div>
          ) : (
            <a href={addLangPrefix('/login', lang)} className="btn btn-dark">{t('login', lang)}</a>
          )}
        </div>
      </nav>
    </div>
  )
}
