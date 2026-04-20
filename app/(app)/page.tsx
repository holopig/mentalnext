'use client'

import { useState } from 'react'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Mosaic from '@/components/Mosaic'
import FindOut from '@/components/FindOut'
import Faq from '@/components/Faq'
import Footer from '@/components/Footer'
import TweaksPanel from '@/components/TweaksPanel'

export default function Home() {
  const [tweaksOpen, setTweaksOpen] = useState(false)

  return (
    <>
      <Nav />
      <Hero />
      <Mosaic />
      <FindOut />
      <Faq />
      <Footer />

      <button
        onClick={() => setTweaksOpen(o => !o)}
        style={{
          position: 'fixed',
          right: 24,
          bottom: tweaksOpen ? 300 : 24,
          width: 44,
          height: 44,
          borderRadius: '50%',
          border: '1px solid var(--line-2)',
          background: '#fff',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 4px 14px rgba(12,16,32,.1)',
          zIndex: 101,
          transition: 'bottom .25s ease',
          color: 'var(--ink)',
        }}
        aria-label="Toggle tweaks"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
        </svg>
      </button>

      <TweaksPanel open={tweaksOpen} />
    </>
  )
}
