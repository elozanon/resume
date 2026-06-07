'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

const neonStyles = [
  { color: '#00e5ff', r: '0,229,255' },
  { color: '#c77dff', r: '199,125,255' },
  { color: '#00ff9f', r: '0,255,159' },
  { color: '#4cc9f0', r: '76,201,240' },
  { color: '#00e5ff', r: '0,229,255' },
  { color: '#f72585', r: '247,37,133' },
]

export default function Capabilities() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].capabilities

  return (
    <section id="capabilities" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-4 glow-cyan">{t.label}</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight">{t.heading}</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.categories.map((cat, i) => {
            const neon = neonStyles[i]
            return (
              <motion.div
                key={cat.title}
                className="group rounded-2xl p-6 transition-all duration-300 cursor-default"
                style={{
                  background: `rgba(${neon.r}, 0.02)`,
                  border: `1px solid rgba(${neon.r}, 0.15)`,
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{
                  borderColor: `rgba(${neon.r}, 0.45)`,
                  boxShadow: `0 0 25px rgba(${neon.r}, 0.1)`,
                }}
              >
                <p
                  className="text-sm font-display font-bold mb-4 tracking-wide"
                  style={{ color: neon.color, textShadow: `0 0 8px rgba(${neon.r}, 0.7)` }}
                >
                  {cat.title.toUpperCase()}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded font-mono text-slate-500 transition-colors duration-200 group-hover:text-slate-400"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="mt-5 rounded-2xl p-5 flex flex-wrap items-center gap-8"
          style={{ background: 'rgba(0,229,255,0.02)', border: '1px solid rgba(0,229,255,0.08)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-slate-600">{t.languagesLabel}</p>
          <div className="flex gap-8">
            {t.languages.map(({ lang: language, level }) => (
              <div key={language} className="flex items-baseline gap-2">
                <span className="text-white text-sm font-medium">{language}</span>
                <span className="font-mono text-xs text-slate-600">{level}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
