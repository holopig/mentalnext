'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'
import { LogoIcon } from '@/components/Icons'
import { addLangPrefix } from '@/lib/lang-path'

export default function LoginPage() {
  const { login } = useAuth()
  const { lang } = useApp()
  const router = useRouter()

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [showPw, setShowPw]     = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await login(email, password)
    setLoading(false)

    if (result.ok) {
      router.push(addLangPrefix('/', lang))
    } else {
      setError(result.error || 'Login failed')
    }
  }

  return (
    <div className="login-page">
      {/* background blobs */}
      <div className="blob login-blob-1" />
      <div className="blob login-blob-2" />

      <div className="login-card">
        {/* Logo */}
        <a href={addLangPrefix('/', lang)} className="logo login-logo">
          <span className="logo-mark"><LogoIcon /></span>
          <span>Mentalabs</span>
        </a>

        <h1 className="login-title">{t('loginTitle', lang)}</h1>
        <p className="login-sub">{t('loginSub', lang)}</p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label htmlFor="email">{t('loginEmail', lang)}</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="login-field">
            <div className="login-field-header">
              <label htmlFor="password">{t('loginPassword', lang)}</label>
              <a href="#" className="login-forgot">{t('loginForgot', lang)}</a>
            </div>
            <div className="login-pw-wrap">
              <input
                id="password"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="login-pw-toggle"
                onClick={() => setShowPw(v => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className="btn btn-accent login-submit"
            disabled={loading}
          >
            {loading ? (
              <span className="login-spinner" />
            ) : (
              t('loginSubmit', lang)
            )}
          </button>
        </form>

        <p className="login-signup-row">
          {t('loginNoAccount', lang)}{' '}
          <a href="#">{t('loginSignUp', lang)}</a>
        </p>
      </div>
    </div>
  )
}
