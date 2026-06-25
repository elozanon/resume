'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export default function Approach() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { lang } = useLanguage()
  const t = translations[lang].approach

  return (
    <section id="approach" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-4 glow-cyan">{t.label}</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-3">{t.heading}</h2>
          <p className="text-slate-500 text-sm max-w-2xl mb-2">{t.subheading}</p>
          <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">{t.intro}</p>
        </motion.div>

        <div className="relative pl-8 md:pl-10">
          <div
            className="absolute left-[11px] top-3 bottom-3 w-px"
            style={{ background: 'linear-gradient(to bottom, rgba(0,229,255,0.5), rgba(0,255,159,0.3) 80%, transparent)' }}
          />

          <div className="space-y-8">
            {t.steps.map((step, i) => {
              const isLast = i === t.steps.length - 1
              return (
                <motion.div
                  key={step.title}
                  className="relative"
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <div
                    className="absolute -left-8 md:-left-10 top-1 w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px]"
                    style={{
                      background: '#050510',
                      border: `2px solid ${isLast ? 'rgba(0,255,159,0.6)' : 'rgba(0,229,255,0.5)'}`,
                      boxShadow: `0 0 10px ${isLast ? 'rgba(0,255,159,0.4)' : 'rgba(0,229,255,0.4)'}`,
                      color: isLast ? '#00ff9f' : '#00e5ff',
                    }}
                  >
                    {i + 1}
                  </div>

                  <div
                    className="rounded-xl p-5"
                    style={
                      isLast
                        ? { background: 'rgba(0,255,159,0.03)', border: '1px solid rgba(0,255,159,0.2)' }
                        : { background: 'rgba(0,229,255,0.015)', border: '1px solid rgba(0,229,255,0.08)' }
                    }
                  >
                    <h3
                      className="font-display font-bold text-base mb-2"
                      style={isLast ? { color: '#00ff9f', textShadow: '0 0 8px rgba(0,255,159,0.5)' } : { color: '#e2e8f0' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
