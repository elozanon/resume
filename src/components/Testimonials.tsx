'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { cvData } from '@/lib/cvData'

const neonStyles = [
  { color: '#00e5ff', r: '0,229,255' },
  { color: '#00ff9f', r: '0,255,159' },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].testimonials

  return (
    <section id="testimonials" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cvData.testimonials.map((item, i) => {
            const neon = neonStyles[i % neonStyles.length]
            return (
              <motion.div
                key={item.name}
                className="rounded-2xl p-7 transition-all duration-300"
                style={{ background: `rgba(${neon.r}, 0.02)`, border: `1px solid rgba(${neon.r}, 0.15)` }}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ borderColor: `rgba(${neon.r}, 0.45)`, boxShadow: `0 0 25px rgba(${neon.r}, 0.1)` }}
              >
                <p
                  className="font-display text-4xl mb-3 leading-none"
                  style={{ color: neon.color, textShadow: `0 0 10px rgba(${neon.r}, 0.6)` }}
                >
                  &ldquo;
                </p>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">{item.quote[lang]}</p>
                <div style={{ borderTop: `1px solid rgba(${neon.r}, 0.15)` }} className="pt-4">
                  <p className="font-display font-bold text-sm text-white">{item.name}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{item.role[lang]}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
