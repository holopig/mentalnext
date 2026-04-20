'use client'

import { useApp } from '@/context/AppContext'
import { t } from '@/lib/translations'

const CHIPS = [
  { emoji: '🧠', en: 'Memory',      ru: 'Память',       es: 'Memoria',      fr: 'Mémoire',      c: 'c1' },
  { emoji: '✨', en: 'Extraversion', ru: 'Экстраверсия', es: 'Extraversión', fr: 'Extraversion', c: 'c2' },
  { emoji: '👥', en: 'Personality',  ru: 'Личность',     es: 'Personalidad', fr: 'Personnalité', c: 'c2' },
  { emoji: '🧩', en: 'Non-verbal',   ru: 'Невербальный', es: 'No verbal',    fr: 'Non verbal',   c: 'c4' },
  { emoji: '🔥', en: 'Crave',        ru: 'Влечение',     es: 'Deseo',        fr: 'Envie',        c: 'c3' },
  { emoji: '🪶', en: 'Feather',      ru: 'Лёгкость',     es: 'Ligereza',     fr: 'Légèreté',     c: 'c7' },
  { emoji: '🧭', en: 'ADHD',         ru: 'СДВГ',         es: 'TDAH',         fr: 'TDAH',         c: 'c5' },
  { emoji: '🌳', en: 'Curiosity',    ru: 'Любознательность', es: 'Curiosidad', fr: 'Curiosité', c: 'c6' },
  { emoji: '🌍', en: 'Empathy',      ru: 'Эмпатия',      es: 'Empatía',      fr: 'Empathie',     c: 'cn' },
] as const

export default function Mosaic() {
  const { lang } = useApp()

  return (
    <section>
      <div className="mosaic">
        <h2>{t('mosaicTitle', lang)}</h2>
        <p className="sub">{t('mosaicSub', lang)}</p>
        <div className="chips">
          {CHIPS.map((chip, i) => (
            <span key={i} className={`chip ${chip.c}`}>
              <span className="emoji">{chip.emoji}</span>
              {chip[lang]}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
