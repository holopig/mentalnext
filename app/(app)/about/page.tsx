'use client'

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'
import { addLangPrefix } from '@/lib/lang-path'

/* ─── Hero ─── */
function AboutHero() {
  const { lang } = useApp()
  return (
    <section className="about-hero">
      <div className="wrap">
        <div className="about-hero-label">Mentalabs</div>
        <h1 className="about-hero-title">
          {t('aboutHeroTitle', lang).split('\n').map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </h1>
        <p className="about-hero-sub">{t('aboutHeroSub', lang)}</p>
      </div>
      <div className="about-hero-gradient" />
    </section>
  )
}

/* ─── Mission ─── */
function Mission() {
  const { lang } = useApp()
  return (
    <section className="about-mission">
      <div className="wrap about-mission-inner">
        <div className="about-mission-icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" fill="var(--accent-soft)" />
            <circle cx="20" cy="20" r="10" stroke="var(--accent)" strokeWidth="1.5" opacity=".4" />
            <circle cx="20" cy="20" r="4" fill="var(--accent)" />
            <path d="M20 4v4M20 32v4M4 20h4M32 20h4" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
          </svg>
        </div>
        <div className="about-mission-content">
          <h2>{t('aboutMissionTitle', lang)}</h2>
          <p>{t('aboutMissionText', lang)}</p>
        </div>
      </div>
    </section>
  )
}

/* ─── Values ─── */
const VALUES = [
  {
    titleKey: 'aboutVal1Title' as const,
    descKey:  'aboutVal1Desc'  as const,
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="14" fill="var(--accent-soft)" />
        <path d="M14 22l6 6 10-11" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="22" r="11" stroke="var(--accent)" strokeWidth="1.4" opacity=".3" />
      </svg>
    ),
  },
  {
    titleKey: 'aboutVal2Title' as const,
    descKey:  'aboutVal2Desc'  as const,
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="14" fill="var(--accent-soft)" />
        <path d="M22 14c-4.418 0-8 3.134-8 7 0 2.196 1.12 4.14 2.876 5.392L16 30l4.5-2.05A9.2 9.2 0 0 0 22 28c4.418 0 8-3.134 8-7s-3.582-7-8-7z" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" fill="none" opacity=".5" />
        <path d="M19 21h6M19 24h4" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    titleKey: 'aboutVal3Title' as const,
    descKey:  'aboutVal3Desc'  as const,
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect width="44" height="44" rx="14" fill="var(--accent-soft)" />
        <rect x="14" y="20" width="16" height="11" rx="3" stroke="var(--accent)" strokeWidth="1.6" />
        <path d="M18 20v-4a4 4 0 0 1 8 0v4" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" opacity=".5" />
        <circle cx="22" cy="25.5" r="1.5" fill="var(--accent)" />
      </svg>
    ),
  },
]

function Values() {
  const { lang } = useApp()
  return (
    <section className="about-values">
      <div className="wrap">
        <div className="section-head">
          <h2>{t('aboutValuesTitle', lang)}</h2>
        </div>
        <div className="about-values-grid">
          {VALUES.map((v, i) => (
            <div key={i} className="about-value-card">
              <div className="about-value-icon">{v.icon}</div>
              <h4>{t(v.titleKey, lang)}</h4>
              <p>{t(v.descKey, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Team ─── */
function Team() {
  const { lang } = useApp()
  return (
    <section className="about-team">
      <div className="wrap about-team-inner">
        <div className="about-team-faces">
          {[
            { initials: 'AK', color: '#E4EAFF', ink: '#2E5BFF' },
            { initials: 'ML', color: '#E8F7EE', ink: '#1F8A4C' },
            { initials: 'SR', color: '#FFF1E6', ink: '#B5541B' },
            { initials: 'TW', color: '#F0E9FD', ink: '#5B3BB8' },
            { initials: 'IO', color: '#FDE8EC', ink: '#B02946' },
          ].map((m, i) => (
            <div
              key={i}
              className="about-avatar"
              style={{ background: m.color, color: m.ink, zIndex: 5 - i }}
            >
              {m.initials}
            </div>
          ))}
        </div>
        <div className="about-team-text">
          <h2>{t('aboutTeamTitle', lang)}</h2>
          <p>{t('aboutTeamSub', lang)}</p>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA ─── */
function AboutCta() {
  const { lang } = useApp()
  return (
    <section className="about-cta">
      <div className="wrap">
        <div className="about-cta-box">
          <div className="blob about-cta-blob-l" />
          <div className="blob about-cta-blob-r" />
          <div className="about-cta-content">
            <h2>{t('aboutCtaTitle', lang)}</h2>
            <p>{t('aboutCtaSub', lang)}</p>
            <a href={addLangPrefix('/tests/mbti', lang)} className="btn btn-accent">
              {t('aboutCtaBtn', lang)}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Page ─── */
export default function AboutPage() {
  return (
    <>
      <Nav />
      <AboutHero />
      <Mission />
      <Values />
      <Team />
      <AboutCta />
      <Footer />
    </>
  )
}
