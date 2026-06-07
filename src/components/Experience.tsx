'use client'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

type Role = { title: string; period: string; bullets: readonly string[] }

function RoleCard({ role, defaultOpen = false }: { role: Role; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300"
      style={{
        border: open ? '1px solid rgba(0,229,255,0.25)' : '1px solid rgba(0,229,255,0.08)',
        background: open ? 'rgba(0,229,255,0.03)' : 'rgba(0,229,255,0.01)',
        boxShadow: open ? '0 0 20px rgba(0,229,255,0.05)' : 'none',
      }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[rgba(0,229,255,0.03)] transition-colors duration-200"
      >
        <div>
          <p className="text-slate-200 font-medium text-sm">{role.title}</p>
          <p className="font-mono text-xs text-slate-600 mt-0.5">{role.period}</p>
        </div>
        <span
          className="font-mono text-sm transition-all duration-300 select-none"
          style={{
            color: open ? '#00e5ff' : '#334155',
            textShadow: open ? '0 0 8px rgba(0,229,255,0.8)' : 'none',
            display: 'inline-block',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          ↓
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <ul className="px-5 pb-5 pt-2 space-y-3">
              {role.bullets.map((bullet, bi) => (
                <li key={bi} className="flex gap-3 text-slate-500 text-sm leading-relaxed">
                  <span className="flex-shrink-0 mt-0.5 text-xs" style={{ color: 'rgba(0,229,255,0.4)' }}>▸</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].experience

  return (
    <section id="experience" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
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

        <div className="relative pl-8 md:pl-10">
          <div
            className="absolute left-[11px] top-3 bottom-3 w-px"
            style={{ background: 'linear-gradient(to bottom, rgba(0,229,255,0.5), rgba(0,229,255,0.05) 80%, transparent)' }}
          />

          <div className="space-y-12">
            {t.companies.map((exp, ei) => (
              <motion.div
                key={exp.company}
                className="relative"
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: ei * 0.12 }}
              >
                <div
                  className="absolute -left-8 md:-left-10 top-1 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: '#050510', border: '2px solid rgba(0,229,255,0.5)', boxShadow: '0 0 10px rgba(0,229,255,0.4)' }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#00e5ff', boxShadow: '0 0 6px #00e5ff' }} />
                </div>

                <div className="mb-4">
                  <h3 className="font-display font-bold text-xl text-white">{exp.company}</h3>
                  <p className="text-slate-600 text-xs font-mono mt-0.5">{exp.meta}</p>
                </div>

                <div className="space-y-3">
                  {exp.roles.map((role, ri) => (
                    <RoleCard key={role.title} role={role} defaultOpen={ei === 0 && ri === 0} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
