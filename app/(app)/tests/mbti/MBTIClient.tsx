'use client'

import { useState, useTransition, useEffect } from 'react'
import { useApp } from '@/context/AppContext'
import { useAuth } from '@/context/AuthContext'
import type { Lang } from '@/lib/translations'
import { MBTI_QUESTIONS, MBTI_TYPES, MBTI_UI, scoreMBTI } from '@/lib/mbti-data'
import { registerAndSaveResult, saveResultForUser } from './actions'
import { LogoIcon } from '@/components/Icons'

interface Props {
  initialLang?: Lang
}

/* ── helpers ─────────────────────────────────────────────── */
function ui(key: keyof typeof MBTI_UI, lang: Lang): string {
  return (MBTI_UI[key] as Record<Lang, string>)[lang]
}

type Screen = 'intro' | 'quiz' | 'register' | 'result'

const EMOJIS = ['👎', '👎', '🤷', '👍', '👍']
const SIZES  = [44, 34, 38, 34, 44]   // px font-size

function useSocialCount() {
  const [n, setN] = useState(0)
  useEffect(() => { setN(Math.floor(Math.random() * 150) + 180) }, [])
  return n
}

/* ── Language switcher ───────────────────────────────────── */
function LangBar({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const LANGS: Lang[] = ['en', 'ru', 'es', 'fr']
  return (
    <select
      className="mbti-lang-select"
      value={lang}
      onChange={e => setLang(e.target.value as Lang)}
    >
      {LANGS.map(l => (
        <option key={l} value={l}>{l.toUpperCase()}</option>
      ))}
    </select>
  )
}

/* ── Shared page header ──────────────────────────────────── */
function MBTIHeader({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <header className="mbti-header">
      <a href="/" className="mbti-header-logo">
        <span className="logo-mark"><LogoIcon /></span>
        <span>Mentalabs</span>
      </a>
      <LangBar lang={lang} setLang={setLang} />
    </header>
  )
}

/* ════════════════════════════════════════════════════════ */
export default function MBTIClient({ initialLang }: Props) {
  const { lang, setLang } = useApp()
  const { user, login }   = useAuth()
  const [isPending, startTransition] = useTransition()
  const socialCount = useSocialCount()

  const [screen, setScreen]     = useState<Screen>('intro')
  const [current, setCurrent]   = useState(0)
  const [answers, setAnswers]   = useState<number[]>(Array(10).fill(0))
  const [mbtiResult, setMbtiResult] = useState<ReturnType<typeof scoreMBTI> | null>(null)
  const [error, setError]       = useState('')

  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')

  /* ── Sync lang from URL on mount ── */
  useEffect(() => {
    if (initialLang) setLang(initialLang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ── Lang switch: update context + URL without navigation ── */
  function handleSetLang(l: Lang) {
    setLang(l)
    const path = l === 'en' ? '/tests/mbti' : `/${l}/tests/mbti`
    window.history.replaceState(null, '', path)
  }

  /* ── answer ── */
  function answer(value: number) {
    const next = [...answers]
    next[current] = value
    setAnswers(next)
    setTimeout(() => {           // brief delay so selection is visible
      if (current < MBTI_QUESTIONS.length - 1) {
        setCurrent(current + 1)
      } else {
        const r = scoreMBTI(next)
        setMbtiResult(r)
        if (user) {
          startTransition(async () => {
            await saveResultForUser({ userId: String(user.id), answers: next, result: r.type, scores: r.scores })
            setScreen('result')
          })
        } else {
          setScreen('register')
        }
      }
    }, 280)
  }

  /* ── register submit ── */
  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    if (!mbtiResult) return
    setError('')
    startTransition(async () => {
      const res = await registerAndSaveResult({ email, password, name, answers, result: mbtiResult.type, scores: mbtiResult.scores })
      if (res.ok) {
        await login(email, password)
        setScreen('result')
      } else {
        setError(res.error ?? 'Something went wrong')
      }
    })
  }

  /* ── retake ── */
  function retake() {
    setAnswers(Array(10).fill(0))
    setCurrent(0)
    setMbtiResult(null)
    setError('')
    setScreen('intro')
  }

  /* ════ INTRO ═══════════════════════════════════════════ */
  if (screen === 'intro') {
    return (
      <div className="mbti-shell mbti-shell--centered">
        <MBTIHeader lang={lang} setLang={handleSetLang} />
        <div className="mbti-card mbti-intro-card">
          <div className="mbti-icon-wrap">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              <rect width="72" height="72" rx="18" fill="var(--accent)"/>
              <circle cx="36" cy="36" r="17" stroke="white" strokeWidth="2" opacity=".3"/>
              <path d="M36 19 L40 29 L51 30.5 L43 38 L45 49 L36 44.5 L27 49 L29 38 L21 30.5 L32 29 Z"
                stroke="white" strokeWidth="2" fill="none" opacity=".9"/>
              <circle cx="36" cy="36" r="5" fill="white" opacity=".95"/>
            </svg>
          </div>

          <h1 className="mbti-intro-title">
            {ui('testTitle', lang)}
            <span className="mbti-intro-accent"> {ui('testAccent', lang)}</span>
          </h1>

          <ul className="mbti-checklist">
            {(['check1', 'check2', 'check3'] as const).map(k => (
              <li key={k}>
                <span className="mbti-check-icon">✓</span>
                {ui(k, lang)}
              </li>
            ))}
          </ul>

          <button className="mbti-start-btn" onClick={() => { setCurrent(0); setScreen('quiz') }}>
            {ui('startBtn', lang)}
          </button>

          {socialCount > 0 && (
            <p className="mbti-social-proof">
              <span className="mbti-live-dot" />
              {socialCount} {ui('taking', lang)}
            </p>
          )}
        </div>
      </div>
    )
  }

  /* ════ QUIZ ════════════════════════════════════════════ */
  if (screen === 'quiz') {
    const q = MBTI_QUESTIONS[current]
    const progress = ((current + 1) / MBTI_QUESTIONS.length) * 100

    return (
      <div className="mbti-shell mbti-shell--quiz">
        {/* sticky top: header + progress */}
        <div className="mbti-quiz-top">
          <MBTIHeader lang={lang} setLang={handleSetLang} />
          <div className="mbti-progress-track">
            <div className="mbti-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* scrollable question area */}
        <div className="mbti-quiz-body">
          <h2 className="mbti-q-heading">{ui('question', lang)}</h2>
          <div className="mbti-q-card">
            <span className="mbti-quote-mark">&ldquo;</span>
            <p className="mbti-q-text">{q.text[lang]}</p>
          </div>
        </div>

        {/* answer dock — pinned to bottom */}
        <div className="mbti-answer-dock">
          <div className="mbti-scale-labels">
            <span>{ui('strongDisagree', lang)}</span>
            <span>{ui('strongAgree', lang)}</span>
          </div>
          <div className="mbti-emoji-row">
            {EMOJIS.map((em, i) => (
              <button
                key={i}
                className={`mbti-emoji-btn${answers[current] === i + 1 ? ' selected' : ''}`}
                style={{ fontSize: SIZES[i] }}
                onClick={() => answer(i + 1)}
                aria-label={String(i + 1)}
              >
                {em}
              </button>
            ))}
          </div>
          <div className="mbti-nav-row">
            <button
              className="mbti-nav-btn"
              onClick={() => setCurrent(c => Math.max(0, c - 1))}
              disabled={current === 0}
              aria-label="Previous"
            >‹</button>
            <span className="mbti-progress-text">
              <strong>{current + 1}</strong> {ui('ofLabel', lang)} {MBTI_QUESTIONS.length}
            </span>
            <button
              className="mbti-nav-btn"
              onClick={() => answers[current] > 0 && setCurrent(c => Math.min(MBTI_QUESTIONS.length - 1, c + 1))}
              disabled={answers[current] === 0 || current === MBTI_QUESTIONS.length - 1}
              aria-label="Next"
            >›</button>
          </div>
        </div>
      </div>
    )
  }

  /* ════ REGISTER ════════════════════════════════════════ */
  if (screen === 'register') {
    return (
      <div className="mbti-shell mbti-shell--centered">
        <MBTIHeader lang={lang} setLang={handleSetLang} />
        <div className="mbti-card mbti-reg-card">
          <div className="mbti-result-teaser">
            <span className="mbti-teaser-type">{mbtiResult?.type ?? '????'}</span>
            <div className="mbti-teaser-blur" />
          </div>

          <h2 className="mbti-reg-title">{ui('regTitle', lang)}</h2>
          <p className="mbti-reg-sub">{ui('regSub', lang)}</p>

          <form className="mbti-reg-form" onSubmit={handleRegister} noValidate>
            <input className="mbti-input" type="text"     placeholder={ui('nameLabel', lang)}  value={name}     onChange={e => setName(e.target.value)}     required />
            <input className="mbti-input" type="email"    placeholder={ui('emailLabel', lang)} value={email}    onChange={e => setEmail(e.target.value)}    required />
            <input className="mbti-input" type="password" placeholder={ui('passLabel', lang)}  value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
            {error && <p className="mbti-error">{error}</p>}
            <button type="submit" className="mbti-start-btn" disabled={isPending}>
              {isPending ? <span className="login-spinner" /> : ui('createBtn', lang)}
            </button>
          </form>

          <p className="mbti-signin-row">
            {ui('alreadyHave', lang)}{' '}
            <a href="/login">{ui('signInLink', lang)}</a>
          </p>
        </div>
      </div>
    )
  }

  /* ════ RESULT ══════════════════════════════════════════ */
  const typeInfo = mbtiResult ? MBTI_TYPES[mbtiResult.type] : null
  const scores   = mbtiResult?.scores
  const DIMS: Array<[string, string]> = [['E','I'],['S','N'],['T','F'],['J','P']]

  return (
    <div className="mbti-shell mbti-shell--centered">
      <MBTIHeader lang={lang} setLang={handleSetLang} />
      <div className="mbti-card mbti-result-card">
        <p className="mbti-result-label">{ui('yourType', lang)}</p>
        <div className="mbti-result-type">{mbtiResult?.type}</div>
        <p className="mbti-result-name">{typeInfo?.name[lang]}</p>
        <p className="mbti-result-desc">{typeInfo?.desc[lang]}</p>

        <div className="mbti-dims">
          {DIMS.map(([a, b]) => {
            const aPct = scores ? (scores as Record<string,number>)[a] : 50
            const bPct = 100 - aPct
            const winner = aPct >= 50 ? a : b
            return (
              <div key={a+b} className="mbti-dim-row">
                <span className={`mbti-dim-letter${aPct >= 50 ? ' active' : ''}`}>{a}</span>
                <div className="mbti-dim-bar-wrap">
                  <div className="mbti-dim-bar-inner">
                    <div className="mbti-dim-bar-a" style={{ width: `${aPct}%` }} />
                    <div className="mbti-dim-bar-b" style={{ width: `${bPct}%` }} />
                  </div>
                </div>
                <span className={`mbti-dim-letter${bPct > aPct ? ' active' : ''}`}>{b}</span>
                <span className="mbti-dim-pct">{winner} {aPct >= 50 ? aPct : bPct}%</span>
              </div>
            )
          })}
        </div>

        <p className="mbti-saved-msg">✓ {ui('savedMsg', lang)}</p>

        <div className="mbti-result-actions">
          <button className="mbti-retake-btn" onClick={retake}>{ui('retakeBtn', lang)}</button>
          <a href="/" className="mbti-start-btn" style={{ textDecoration:'none', textAlign:'center' }}>
            {ui('homeBtn', lang)}
          </a>
        </div>
      </div>
    </div>
  )
}
