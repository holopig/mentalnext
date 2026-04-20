'use client'

import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'

const steps = [
  {
    num: 1,
    titleKey: 'step1Title',
    descKey: 'step1Desc',
    illu: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="28" r="14" fill="var(--accent)" opacity=".25"/>
        <rect x="20" y="44" width="40" height="26" rx="10" fill="var(--accent)" opacity=".5"/>
      </svg>
    ),
    illuLabel: '// illu: person choosing',
  },
  {
    num: 2,
    titleKey: 'step2Title',
    descKey: 'step2Desc',
    illu: (
      <svg width="90" height="80" viewBox="0 0 90 80" fill="none">
        <rect x="6" y="20" width="30" height="50" rx="8" fill="var(--accent)" opacity=".35"/>
        <rect x="42" y="10" width="18" height="60" rx="6" fill="var(--accent)" opacity=".55"/>
        <circle cx="75" cy="40" r="10" fill="var(--accent)" opacity=".4"/>
      </svg>
    ),
    illuLabel: '// illu: two people, goals',
  },
  {
    num: 3,
    titleKey: 'step3Title',
    descKey: 'step3Desc',
    illu: (
      <svg width="100" height="80" viewBox="0 0 100 80" fill="none">
        <polyline points="8,60 28,40 48,48 68,22 92,30" stroke="var(--accent)" strokeWidth="3" fill="none"/>
        <circle cx="28" cy="40" r="4" fill="var(--accent)"/>
        <circle cx="48" cy="48" r="4" fill="var(--accent)"/>
        <circle cx="68" cy="22" r="4" fill="var(--accent)"/>
        <rect x="6" y="66" width="90" height="6" rx="3" fill="var(--accent)" opacity=".25"/>
      </svg>
    ),
    illuLabel: '// illu: insight chart',
  },
] as const

export default function FindOut() {
  const { lang } = useApp()

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="findout">
          <div className="blob" />
          <div className="blob right" />
          <div className="section-head" style={{ marginBottom: 20, position: 'relative', zIndex: 1 }}>
            <h2>{t('findoutTitle', lang)}</h2>
          </div>

          <div className="findout-grid">
            {steps.map(step => (
              <div key={step.num} className="findout-card">
                <div className="step-num">{step.num}</div>
                <h4>{t(step.titleKey, lang)}</h4>
                <p style={{ color: 'var(--muted)', fontSize: 13, margin: '6px 0 0', lineHeight: 1.55 }}>
                  {t(step.descKey, lang)}
                </p>
                <div className="illu">
                  {step.illu}
                  <span className="illu-label">{step.illuLabel}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="callouts">
            <div className="callout">
              <div>
                <h5>{t('callout1Title', lang)}</h5>
                <p>{t('callout1Desc', lang)}</p>
              </div>
              <div className="mini-illu" />
            </div>
            <div className="callout">
              <div>
                <h5>{t('callout2Title', lang)}</h5>
                <p>{t('callout2Desc', lang)}</p>
              </div>
              <div className="mini-illu" />
            </div>
          </div>

          <div className="findout-cta">
            <button className="btn btn-accent">{t('joinNow', lang)}</button>
          </div>
        </div>
      </div>
    </section>
  )
}
