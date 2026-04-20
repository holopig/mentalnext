'use client'

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'

/* ─── Top contact bar ─── */
function TopBar() {
  const { lang } = useApp()
  return (
    <div className="pricing-topbar">
      <div className="wrap pricing-topbar-inner">
        <span className="pricing-topbar-contact">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          {t('pricingTopPhone', lang)}
        </span>
        <span className="pricing-topbar-contact">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
          </svg>
          {t('pricingTopContacts', lang)}
        </span>
      </div>
    </div>
  )
}

/* ─── Hero ─── */
function PricingHero() {
  const { lang } = useApp()
  return (
    <section className="pricing-hero">
      <div className="wrap">
        <h1>{t('pricingHeroTitle', lang)}</h1>
        <p className="pricing-hero-sub">{t('pricingHeroSub', lang)}</p>
      </div>
    </section>
  )
}

/* ─── Plans ─── */
const PLANS = [
  {
    titleKey:  'plan7Title'    as const,
    price:     '$1.95',
    subKey:    'plan7Sub'      as const,
    featured:  false,
    featKeys:  ['planFeat1', 'planFeat2', 'planFeat3'] as const,
  },
  {
    titleKey:  'planLifeTitle' as const,
    price:     '$99.95',
    subKey:    'planLifeSub'   as const,
    featured:  true,
    featKeys:  ['planFeat1', 'planFeat2', 'planFeat3', 'planFeat4', 'planFeat5'] as const,
  },
  {
    titleKey:  'plan28Title'   as const,
    price:     '$39.95',
    subKey:    'plan28Sub'     as const,
    featured:  false,
    featKeys:  ['planFeat1', 'planFeat2', 'planFeat3'] as const,
  },
]

function PricingCards() {
  const { lang } = useApp()
  return (
    <section className="pricing-band">
      <div className="blob pricing-blob-l" />
      <div className="blob pricing-blob-r" />
      <div className="wrap pricing-cards-wrap">
        {PLANS.map((plan, i) => (
          <div key={i} className={`pricing-card${plan.featured ? ' featured' : ''}`}>
            {plan.featured && (
              <div className="pricing-badge">{t('mostPopular', lang)}</div>
            )}
            <div className="pricing-card-top">
              <p className="pricing-plan-name">{t(plan.titleKey, lang)}</p>
              <div className="pricing-price">{plan.price}</div>
              <p className="pricing-plan-sub">{t(plan.subKey, lang)}</p>
            </div>
            <div className="pricing-divider" />
            <ul className="pricing-feats">
              {plan.featKeys.map(key => (
                <li key={key}>
                  <span className="pricing-check">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  {t(key, lang)}
                </li>
              ))}
            </ul>
            <button className={`pricing-cta${plan.featured ? ' pricing-cta-filled' : ''}`}>
              {t('tryNowBtn', lang)}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── Why section ─── */
const WHY = [
  {
    titleKey: 'why1Title' as const,
    descKey:  'why1Desc'  as const,
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" fill="var(--accent-soft)"/>
        <path d="M13 20l5 5 9-9" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 10a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" stroke="var(--accent)" strokeWidth="1.5" opacity=".3"/>
      </svg>
    ),
  },
  {
    titleKey: 'why2Title' as const,
    descKey:  'why2Desc'  as const,
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" fill="var(--accent-soft)"/>
        <rect x="11" y="14" width="18" height="13" rx="3" stroke="var(--accent)" strokeWidth="1.5" opacity=".3"/>
        <path d="M14 19h12M14 23h8" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="27" cy="14" r="4" fill="var(--accent)" opacity=".8"/>
        <path d="M26 14l.8.8 1.7-1.6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    titleKey: 'why3Title' as const,
    descKey:  'why3Desc'  as const,
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" fill="var(--accent-soft)"/>
        <rect x="13" y="18" width="14" height="10" rx="2.5" stroke="var(--accent)" strokeWidth="1.5"/>
        <path d="M16 18v-3a4 4 0 0 1 8 0v3" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" opacity=".5"/>
        <circle cx="20" cy="23" r="1.5" fill="var(--accent)"/>
      </svg>
    ),
  },
]

function WhySection() {
  const { lang } = useApp()
  return (
    <section className="why-section">
      <div className="wrap">
        <div className="section-head">
          <h2>{t('whyTitle', lang)}</h2>
        </div>
        <div className="why-grid">
          {WHY.map((item, i) => (
            <div key={i} className="why-card">
              <div className="why-icon">{item.icon}</div>
              <h4>{t(item.titleKey, lang)}</h4>
              <p>{t(item.descKey, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Page ─── */
export default function PricingPage() {
  return (
    <>
      <Nav />
      <PricingHero />
      <PricingCards />
      <WhySection />
      <PricingFooter />
    </>
  )
}

function PricingFooter() {
  const { lang } = useApp()
  return (
    <footer className="pricing-footer">
      <div className="wrap">
        <div className="pricing-foot-row">
          <a className="logo" href="/">
            <span className="logo-mark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7c0-2 2-3 4-3s4 1 4 3v10c0 2-2 3-4 3s-4-1-4-3"/>
                <path d="M20 17c0 2-2 3-4 3s-4-1-4-3V7c0-2 2-3 4-3s4 1 4 3"/>
              </svg>
            </span>
            <span>Mentalabs</span>
          </a>
          <div className="foot-links">
            <a href="#">{t('cancelSubscription', lang)}</a>
            <a href="#">{t('faqLink', lang)}</a>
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
