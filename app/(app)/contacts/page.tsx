'use client'

import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'

/* ─── Hero ─── */
function ContactHero() {
  const { lang } = useApp()
  return (
    <section className="contact-hero">
      <div className="wrap">
        <div className="about-hero-label">Mentalabs</div>
        <h1 className="contact-hero-title">
          {t('contactHeroTitle', lang).split('\n').map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </h1>
        <p className="contact-hero-sub">{t('contactHeroSub', lang)}</p>
      </div>
    </section>
  )
}

/* ─── Contact form ─── */
function ContactForm() {
  const { lang } = useApp()
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Simulate a send delay
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 900)
  }

  if (sent) {
    return (
      <div className="contact-sent">
        <div className="contact-sent-icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" fill="var(--accent-soft)" />
            <path d="M13 20l5 5 9-9" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3>{t('contactSentMsg', lang)}</h3>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h3 className="contact-form-title">{t('contactFormTitle', lang)}</h3>

      <div className="contact-field">
        <label>{t('contactNameLabel', lang)}</label>
        <input type="text" required placeholder="Alex Johnson" />
      </div>

      <div className="contact-field">
        <label>{t('contactEmailLabel', lang)}</label>
        <input type="email" required placeholder="you@example.com" />
      </div>

      <div className="contact-field">
        <label>{t('contactSubjectLabel', lang)}</label>
        <input type="text" required placeholder="..." />
      </div>

      <div className="contact-field">
        <label>{t('contactMessageLabel', lang)}</label>
        <textarea rows={5} required placeholder="..." />
      </div>

      <button type="submit" className="btn btn-accent contact-submit" disabled={loading}>
        {loading ? <span className="login-spinner" /> : t('contactSubmit', lang)}
      </button>
    </form>
  )
}

/* ─── Contact info panel ─── */
function ContactInfo() {
  const { lang } = useApp()
  return (
    <aside className="contact-info">
      <h3 className="contact-info-title">{t('contactInfoTitle', lang)}</h3>

      <ul className="contact-info-list">
        <li>
          <span className="contact-info-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </span>
          <span>{t('contactEmailInfo', lang)}</span>
        </li>
        <li>
          <span className="contact-info-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </span>
          <span>{t('contactPhoneInfo', lang)}</span>
        </li>
        <li className="contact-info-addr">
          <span className="contact-info-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </span>
          <span>
            {t('contactAddrInfo', lang).split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </span>
        </li>
      </ul>

      <div className="contact-hours">
        <div className="contact-hours-label">{t('contactHoursTitle', lang)}</div>
        <div className="contact-hours-val">{t('contactHoursInfo', lang)}</div>
      </div>

      <div className="contact-socials">
        <div className="contact-socials-label">{t('contactFollowUs', lang)}</div>
        <div className="contact-socials-row">
          {/* X / Twitter */}
          <a href="#" className="contact-social-btn" aria-label="X (Twitter)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          {/* Instagram */}
          <a href="#" className="contact-social-btn" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </a>
          {/* LinkedIn */}
          <a href="#" className="contact-social-btn" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
        </div>
      </div>
    </aside>
  )
}

/* ─── Page ─── */
export default function ContactsPage() {
  return (
    <>
      <Nav />
      <ContactHero />
      <section className="contact-body">
        <div className="wrap contact-body-inner">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
      <Footer />
    </>
  )
}
