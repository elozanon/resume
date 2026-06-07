'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].education

  return (
    <section id="education" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.schools.map((edu, i) => (
            <motion.div
              key={edu.institution}
              className="card-neon rounded-2xl p-7"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">{edu.institution}</h3>
                  <p className="text-slate-600 text-xs font-mono mt-0.5">{edu.full} · {edu.location}</p>
                </div>
                <span
                  className="px-2.5 py-1 text-xs font-mono rounded whitespace-nowrap"
                  style={{ background: 'rgba(0,229,255,0.07)', border: '1px solid rgba(0,229,255,0.2)', color: '#00e5ff', textShadow: '0 0 6px rgba(0,229,255,0.6)' }}
                >
                  {edu.tag}
                </span>
              </div>

              <p className="text-slate-300 text-sm mb-1">{edu.degree}</p>
              <p className="text-slate-600 text-xs font-mono mb-5">{edu.period}</p>

              <div className="mb-5">
                <div
                  className="inline-flex flex-col px-4 py-2.5 rounded-lg"
                  style={{ background: 'rgba(0,255,159,0.05)', border: '1px solid rgba(0,255,159,0.2)' }}
                >
                  <p className="font-display font-bold text-xl glow-green leading-none">{edu.gpa}</p>
                  <p className="font-mono text-[10px] mt-1" style={{ color: 'rgba(0,255,159,0.5)', textShadow: 'none' }}>GPA</p>
                </div>
              </div>

              <ul className="space-y-2">
                {edu.honors.map((h) => (
                  <li key={h} className="flex gap-2.5 text-slate-600 text-xs">
                    <span className="flex-shrink-0 mt-0.5" style={{ color: 'rgba(0,229,255,0.4)' }}>✦</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
