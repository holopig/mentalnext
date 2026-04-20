'use client'

import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'
import { FAQ } from '@/lib/data'
import { ChevronDown } from './Icons'

export default function Faq() {
  const { lang } = useApp()
  const [open, setOpen] = useState<number>(0)

  return (
    <section className="faq">
      <div className="wrap">
        <div className="section-head">
          <h2>{t('faqTitle', lang)}</h2>
        </div>
        <div className="faq-grid">
          {FAQ.map((item, i) => (
            <div
              key={i}
              className={`faq-item${open === i ? ' open' : ''}`}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <div className="faq-row">
                <span>{item.q[lang]}</span>
                <span className="faq-chev"><ChevronDown /></span>
              </div>
              <div className="faq-ans">{item.a[lang]}</div>
            </div>
          ))}
        </div>
        <div className="faq-cta">
          <button className="btn btn-accent">{t('exploreTests', lang)}</button>
        </div>
      </div>
    </section>
  )
}
