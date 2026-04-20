'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'
import { TESTS } from '@/lib/data'
import { ICONS, ArrowLeft, ArrowRight } from './Icons'
import { addLangPrefix } from '@/lib/lang-path'

const PER_VIEW = 3

export default function TestSlider() {
  const { lang, cardStyle } = useApp()
  const [index, setIndex] = useState(0)
  const [cardW, setCardW] = useState(0)
  const gridRef = useRef<HTMLDivElement>(null)
  const pages = Math.max(1, TESTS.length - PER_VIEW + 1)

  const measure = useCallback(() => {
    const first = gridRef.current?.querySelector<HTMLElement>('.test-card')
    if (!first) return
    const gap = 16
    setCardW(first.getBoundingClientRect().width + gap)
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const clampedIndex = Math.min(index, pages - 1)
  const offset = cardW * clampedIndex

  const fillLeft = ((clampedIndex / pages) * 100).toFixed(2)
  const fillW = (100 / pages).toFixed(2)

  function cardBorderStyle(base: React.CSSProperties): React.CSSProperties {
    if (cardStyle === 'bold') return { ...base, borderColor: 'var(--ink)', borderWidth: '1.5px' }
    return base
  }

  return (
    <div className="test-cards-wrap">
      <div className="test-cards-head" />

      <div className="slider-viewport">
        <div
          ref={gridRef}
          className="test-grid"
          style={{ transform: `translateX(${-offset}px)` }}
        >
          {TESTS.map(test => {
            const IconComp = ICONS[test.icon]
            return (
              <article
                key={test.id}
                className="test-card"
                style={cardBorderStyle({})}
              >
                <div className="test-card-top">
                  <div className="test-card-icon">{IconComp && <IconComp />}</div>
                  <span className="test-card-meta">
                    {test.questions} Q · {test.time[lang]}
                  </span>
                </div>
                <h4>{test.title[lang]}</h4>
                <p>{test.desc[lang]}</p>
                <div className="test-card-tags">
                  {test.tags.map((tag, i) => (
                    <span key={i} className={`tag ${tag.klass}`}>{tag.label[lang]}</span>
                  ))}
                  <span className="tag">n/n</span>
                </div>
                <div className="test-card-footer">
                  <span className="meta">
                    ★ 4.{7 + (test.id.length % 3)} · {(test.id.length * 117).toString()}k {t('kTaken', lang)}
                  </span>
                  {test.id === 'mbti' ? (
                    <a href={addLangPrefix('/tests/mbti', lang)} className="try-btn">{t('tryNow', lang)}</a>
                  ) : (
                    <button className="try-btn">{t('tryNow', lang)}</button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <div className="slider-controls">
        <button
          className="slider-arrow"
          aria-label="Previous"
          disabled={clampedIndex === 0}
          onClick={() => setIndex(i => Math.max(0, i - 1))}
        >
          <ArrowLeft />
        </button>

        <div className="slider-track-bar">
          <div
            className="fill"
            style={{ left: `${fillLeft}%`, width: `${fillW}%` }}
          />
        </div>

        <button
          className="slider-arrow"
          aria-label="Next"
          disabled={clampedIndex >= pages - 1}
          onClick={() => setIndex(i => Math.min(pages - 1, i + 1))}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  )
}
