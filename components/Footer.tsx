'use client'

import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'
import { LogoIcon } from './Icons'

export default function Footer() {
  const { lang } = useApp()

  return (
    <footer>
      <div className="wrap">
        <div className="foot-row">
          <a className="logo" href="#">
            <span className="logo-mark"><LogoIcon /></span>
            <span>Mentalabs</span>
          </a>
          <div className="foot-links">
            <a href="#">{t('contactUs', lang)}</a>
            <a href="#">{t('privacyPolicy', lang)}</a>
            <a href="#">{t('termsConditions', lang)}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>{t('copyright', lang)}</span>
          <span>{t('disclaimer', lang)}</span>
        </div>
      </div>
    </footer>
  )
}
