'use client'

import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'
import TestSlider from './TestSlider'

export default function Hero() {
  const { lang } = useApp()

  return (
    <section className="hero">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <h1>
          {t('heroLine1', lang)}{' '}
          <span className="accent">{t('heroAccent', lang)}</span>
        </h1>
        <p className="hero-sub">{t('heroSub', lang)}</p>
        <div className="hero-cta">
          <button className="btn btn-accent">{t('exploreTests', lang)}</button>
        </div>
        <TestSlider />
      </div>
    </section>
  )
}
