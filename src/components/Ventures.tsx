'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

const neonStyles = [
  { color: '#00e5ff', r: '0,229,255' },
  { color: '#f72585', r: '247,37,133' },
]

export default function Ventures() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].ventures

  return (
    <section id="ventures" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-4 glow-cyan">{t.label}</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-3">{t.heading}</h2>
          <p className="text-slate-500 text-sm max-w-2xl">{t.subheading}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {t.projects.map((project, i) => {
            const neon = neonStyles[i % neonStyles.length]
            return (
              <motion.div
                key={project.name}
                className="rounded-2xl p-7 transition-all duration-300"
                style={{ background: `rgba(${neon.r}, 0.02)`, border: `1px solid rgba(${neon.r}, 0.15)` }}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ borderColor: `rgba(${neon.r}, 0.45)`, boxShadow: `0 0 25px rgba(${neon.r}, 0.1)` }}
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3
                    className="font-display font-bold text-2xl"
                    style={{ color: neon.color, textShadow: `0 0 10px rgba(${neon.r}, 0.6)` }}
                  >
                    {project.name}
                  </h3>
                  <span
                    className="px-2.5 py-1 text-[10px] font-mono rounded whitespace-nowrap mt-1"
                    style={{ background: `rgba(${neon.r}, 0.07)`, border: `1px solid rgba(${neon.r}, 0.2)`, color: neon.color }}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-slate-300 text-sm font-medium mb-3">{project.tagline}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 text-xs rounded font-mono text-slate-500"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2.5">
                  {project.highlights.map((h, hi) => (
                    <li key={hi} className="flex gap-2.5 text-slate-500 text-xs leading-relaxed">
                      <span className="flex-shrink-0 mt-0.5" style={{ color: `rgba(${neon.r}, 0.5)` }}>▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
