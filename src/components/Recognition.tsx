'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export default function Recognition() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].recognition

  return (
    <section id="recognition" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.awards.map((award, i) => (
            <motion.div
              key={award.title}
              className="flex gap-4 rounded-2xl p-5 transition-all duration-300"
              style={
                award.highlight
                  ? { background: 'rgba(0,255,159,0.03)', border: '1px solid rgba(0,255,159,0.2)' }
                  : { background: 'rgba(0,229,255,0.02)', border: '1px solid rgba(0,229,255,0.08)' }
              }
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              whileHover={
                award.highlight
                  ? { borderColor: 'rgba(0,255,159,0.4)', boxShadow: '0 0 20px rgba(0,255,159,0.07)' }
                  : { borderColor: 'rgba(0,229,255,0.25)', boxShadow: '0 0 20px rgba(0,229,255,0.05)' }
              }
            >
              <div
                className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={
                  award.highlight
                    ? { background: 'rgba(0,255,159,0.08)', border: '1px solid rgba(0,255,159,0.2)' }
                    : { background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.1)' }
                }
              >
                {award.icon}
              </div>
              <div>
                <p
                  className="text-sm font-medium mb-1"
                  style={
                    award.highlight
                      ? { color: '#00ff9f', textShadow: '0 0 8px rgba(0,255,159,0.5)' }
                      : { color: '#e2e8f0' }
                  }
                >
                  {award.title}
                </p>
                <p className="text-slate-600 text-xs leading-relaxed">{award.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <p className="text-slate-600 font-mono text-xs tracking-wider uppercase mb-6">{t.cta}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="mailto:edgar.lozano8383@gmail.com" className="btn-neon-solid px-6 py-3 rounded-xl font-mono text-sm tracking-wider">
              edgar.lozano8383@gmail.com
            </a>
            <a href="tel:+524421090746" className="btn-neon px-6 py-3 rounded-xl font-mono text-sm tracking-wider">
              +52 442 109 0746
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
