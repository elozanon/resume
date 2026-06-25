'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

const tagColors: Record<string, string> = {
  Portfolio: '#00e5ff',
  ARIA: '#f72585',
  Zyra: '#00ff9f',
}

export default function Now() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].now

  return (
    <section id="now" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: '#00ff9f' }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#00ff9f' }} />
            </span>
            <p className="font-mono text-xs tracking-[0.25em] uppercase glow-green">{t.label}</p>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-3">{t.heading}</h2>
          <p className="text-slate-500 text-sm max-w-2xl">{t.subheading}</p>
        </motion.div>

        <div className="space-y-3">
          {t.entries.map((entry, i) => {
            const color = tagColors[entry.tag] ?? '#00e5ff'
            return (
              <motion.div
                key={entry.date + entry.tag}
                className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5 rounded-xl p-5"
                style={{ background: 'rgba(0,229,255,0.015)', border: '1px solid rgba(0,229,255,0.08)' }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:w-24 flex-shrink-0">
                  <span className="font-mono text-xs text-slate-600">{entry.date}</span>
                  <span
                    className="px-2 py-0.5 text-[10px] font-mono rounded"
                    style={{ background: `${color}1a`, border: `1px solid ${color}40`, color }}
                  >
                    {entry.tag}
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{entry.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
