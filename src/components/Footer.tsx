'use client'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { cvData } from '@/lib/cvData'

export default function Footer() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <footer className="py-8 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-slate-600 tracking-wider">
          edgar.lozano8383@gmail.com · +52 442 109 0746 · Mexico City, MX
        </p>
        <a
          href={cvData.identity.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs glow-green tracking-wider hover:underline"
        >
          {t.hero.cta3}
        </a>
        <p className="font-mono text-xs text-slate-700">
          © 2025 {t.footer}
        </p>
      </div>
    </footer>
  )
}
