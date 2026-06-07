'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export default function Nav() {
  const { lang, toggleLang } = useLanguage()
  const t = translations[lang].nav

  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const ids = t.links.map((l) => l.href.slice(1))
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id)
          return
        }
      }
      setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [t.links])

  return (
    <motion.header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050510]/80 backdrop-blur-md border-b border-[#00e5ff]/10'
          : 'bg-transparent'
      }`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-display text-sm font-bold tracking-[0.2em] glow-cyan transition-all">
          EL
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {t.links.map(({ href, label }) => {
            const id = href.slice(1)
            const isActive = active === id
            return (
              <a
                key={href}
                href={href}
                className={`font-mono text-xs tracking-wider transition-all duration-200 relative ${
                  isActive ? 'glow-cyan' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {label.toUpperCase()}
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-px"
                    style={{
                      background: 'linear-gradient(90deg, transparent, #00e5ff, transparent)',
                      boxShadow: '0 0 6px #00e5ff',
                    }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className="font-mono text-xs tracking-widest px-3 py-1.5 rounded transition-all duration-200 relative overflow-hidden"
            style={{
              border: '1px solid rgba(0,229,255,0.25)',
              color: 'rgba(0,229,255,0.7)',
            }}
            aria-label="Toggle language"
          >
            <span
              className={`transition-all duration-300 ${lang === 'en' ? 'opacity-100' : 'opacity-40'}`}
              style={lang === 'en' ? { textShadow: '0 0 8px rgba(0,229,255,0.8)' } : {}}
            >
              EN
            </span>
            <span className="mx-1.5 text-slate-700">|</span>
            <span
              className={`transition-all duration-300 ${lang === 'es' ? 'opacity-100' : 'opacity-40'}`}
              style={lang === 'es' ? { textShadow: '0 0 8px rgba(0,229,255,0.8)' } : {}}
            >
              ES
            </span>
          </button>

          <a href="mailto:edgar.lozano8383@gmail.com" className="btn-neon text-xs font-mono tracking-wider px-4 py-1.5 rounded">
            {t.cta}
          </a>
        </div>
      </div>
    </motion.header>
  )
}
