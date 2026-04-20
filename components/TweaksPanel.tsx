'use client'

import { useApp, type Theme, type CardStyle } from '@/context/AppContext'
import { t } from '@/lib/translations'

export default function TweaksPanel({ open }: { open: boolean }) {
  const { lang, theme, cardStyle, setTheme, setCardStyle } = useApp()

  return (
    <div className={`tweaks-panel${open ? ' open' : ''}`}>
      <h5>
        {t('tweaksTitle', lang)} <small>{t('tweaksLivePreview', lang)}</small>
      </h5>
      <div className="tw-label">{t('colorScheme', lang)}</div>
      <div className="tw-row">
        {(['blue', 'indigo'] as Theme[]).map(th => (
          <div
            key={th}
            className={`tw-swatch${theme === th ? ' on' : ''}`}
            style={{ background: th === 'blue' ? '#2E5BFF' : '#5B4BFF' }}
            onClick={() => setTheme(th)}
          />
        ))}
      </div>
      <div className="tw-label">{t('cardStyle', lang)}</div>
      <div className="tw-row">
        {([['soft', t('soft', lang)], ['bold', t('boldOutline', lang)]] as [CardStyle, string][]).map(([style, label]) => (
          <button
            key={style}
            className={`tw-opt${cardStyle === style ? ' on' : ''}`}
            onClick={() => setCardStyle(style)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
