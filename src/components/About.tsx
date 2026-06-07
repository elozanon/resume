'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  const { lang } = useLanguage()
  const t = translations[lang].about

  return (
    <section id="about" className="py-28 px-6" style={{ borderTop: '1px solid rgba(0,229,255,0.08)' }}>
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="font-mono text-xs tracking-[0.25em] uppercase mb-4 glow-cyan">{t.label}</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6 leading-tight max-w-2xl">
            {t.heading}
            <br />
            <span className="text-slate-500 font-normal text-2xl md:text-3xl">{t.subheading}</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-3xl leading-relaxed mb-16">
            {t.body}{' '}
            <span className="glow-green font-semibold">{t.bodyMetric}</span>{' '}
            {t.bodyTail}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {t.metrics.map((m, i) => (
            <FadeIn key={m.label} delay={i * 0.08}>
              <div className="card-neon-green rounded-2xl p-6 h-full">
                <p className="font-display font-bold text-3xl glow-green leading-none mb-0.5">
                  {m.value}
                  <span className="text-base font-normal ml-1" style={{ color: 'rgba(0,255,159,0.45)', textShadow: 'none' }}>
                    {m.unit}
                  </span>
                </p>
                <p className="text-white text-sm font-medium mt-2 mb-2">{m.label}</p>
                <p className="text-slate-600 text-xs leading-relaxed">{m.detail}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
