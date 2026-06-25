'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { cvData } from '@/lib/cvData'

function useTypewriter(words: readonly string[]) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDeleting(false)
    setIndex(0)
  }, [words])

  useEffect(() => {
    const target = words[index]
    let timeout: ReturnType<typeof setTimeout>
    if (!deleting) {
      if (displayed.length < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 65)
      } else {
        timeout = setTimeout(() => setDeleting(true), 2800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
      } else {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, index, words])

  return displayed
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Hero() {
  const { lang } = useLanguage()
  const t = translations[lang].hero
  const typed = useTypewriter(t.subtitles)

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.07) 0%, transparent 65%)', transform: 'translate(-30%, -30%)' }}
        />
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(247,37,133,0.06) 0%, transparent 60%)', transform: 'translate(30%, 30%)' }}
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,229,255,0.12) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          opacity: 0.35,
        }}
      />
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.5), transparent)', boxShadow: '0 0 20px rgba(0,229,255,0.4)' }}
      />

      <div className="max-w-6xl mx-auto w-full relative z-10 pt-20">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-7">
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ background: '#00e5ff', boxShadow: '0 0 8px #00e5ff' }}
            />
            <span className="font-mono text-xs tracking-[0.25em] text-slate-500 uppercase">
              {t.label}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display font-black leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 11vw, 9rem)' }}
          >
            <span className="block text-white" style={{ textShadow: '0 0 40px rgba(255,255,255,0.1)' }}>
              EDGAR
            </span>
            <span className="block glow-soft-cyan">LOZANO</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-1 font-mono"
            style={{ fontSize: 'clamp(0.85rem, 2.2vw, 1.35rem)' }}
          >
            <span className="text-slate-400">{typed}</span>
            <span
              className="inline-block w-0.5 h-[1em] align-middle animate-blink"
              style={{ background: '#00e5ff', boxShadow: '0 0 6px #00e5ff' }}
            />
          </motion.div>

          <motion.p variants={itemVariants} className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed">
            <span className="glow-green font-bold">{t.taglineMetric}</span>{' '}
            {t.taglineText}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-1">
            <a
              href={cvData.identity.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon-solid-green px-5 py-2.5 rounded-lg text-sm font-mono tracking-wider"
            >
              {t.cta3}
            </a>
            <a href="#experience" className="btn-neon px-5 py-2.5 rounded-lg text-sm font-mono tracking-wider">
              {t.cta2}
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-10 pt-6"
            style={{ borderTop: '1px solid rgba(0,229,255,0.1)' }}
          >
            {t.stats.map(({ value, unit, label }) => (
              <div key={label}>
                <p className="font-display font-bold text-2xl glow-green">
                  {value}
                  {unit && (
                    <span className="text-base font-normal ml-1" style={{ color: 'rgba(0,255,159,0.5)', textShadow: 'none' }}>
                      {unit}
                    </span>
                  )}
                </p>
                <p className="font-mono text-xs text-slate-600 tracking-wider mt-0.5 uppercase">{label}</p>
              </div>
            ))}
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-slate-500 text-xs md:text-sm font-mono max-w-lg pl-4"
            style={{ borderLeft: '2px solid rgba(0,255,159,0.4)' }}
          >
            {t.efficiencyLine}
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-6 flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <div
          className="w-[18px] h-7 rounded-full flex justify-center pt-1.5"
          style={{ border: '1px solid rgba(0,229,255,0.3)', boxShadow: '0 0 8px rgba(0,229,255,0.1)' }}
        >
          <motion.div
            className="w-0.5 h-1.5 rounded-full"
            style={{ background: '#00e5ff' }}
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <span className="font-mono text-[10px] text-slate-700 tracking-[0.2em] uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}
