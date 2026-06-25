'use client'
import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

type Message = { role: 'user' | 'assistant'; content: string }

export default function EdgarAI() {
  const { lang } = useLanguage()
  const t = translations[lang].chat

  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isOpen])

  async function sendMessage(text: string) {
    const userMessage: Message = { role: 'user', content: text }
    const nextMessages = [...messages, userMessage]
    setMessages([...nextMessages, { role: 'assistant', content: '' }])
    setInput('')
    setIsLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages, lang }),
      })

      if (!res.ok || !res.body) throw new Error('Request failed')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let assistantText = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        assistantText += decoder.decode(value, { stream: true })
        setMessages((prev) => {
          const copy = [...prev]
          copy[copy.length - 1] = { role: 'assistant', content: assistantText }
          return copy
        })
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev]
        copy[copy.length - 1] = { role: 'assistant', content: t.error }
        return copy
      })
    } finally {
      setIsLoading(false)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text || isLoading) return
    sendMessage(text)
  }

  return (
    <>
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 rounded-full font-mono text-sm tracking-wider"
        style={{
          background: 'rgba(0,229,255,0.1)',
          border: '1px solid rgba(0,229,255,0.5)',
          color: '#00e5ff',
          textShadow: '0 0 8px rgba(0,229,255,0.8)',
          boxShadow: '0 0 20px rgba(0,229,255,0.25)',
        }}
        whileHover={{ boxShadow: '0 0 30px rgba(0,229,255,0.4)' }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: '#00e5ff' }} />
          <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#00e5ff' }} />
        </span>
        {isOpen ? '✕' : t.label}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex flex-col w-[min(380px,calc(100vw-3rem))] h-[min(560px,calc(100vh-8rem))] rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(5,5,16,0.97)',
              border: '1px solid rgba(0,229,255,0.25)',
              boxShadow: '0 0 40px rgba(0,229,255,0.12)',
            }}
          >
            <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(0,229,255,0.12)' }}>
              <p className="font-display font-bold text-sm glow-cyan">{t.title}</p>
              <p className="text-slate-600 text-xs mt-1 leading-relaxed">{t.subtitle}</p>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-slate-400 text-sm leading-relaxed">{t.welcome}</p>
                  <div className="flex flex-col gap-2">
                    {t.suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => sendMessage(s)}
                        className="text-left px-3 py-2 rounded-lg text-xs font-mono transition-colors"
                        style={{ background: 'rgba(0,229,255,0.04)', border: '1px solid rgba(0,229,255,0.15)', color: '#00e5ff' }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <div
                  key={i}
                  className="text-sm leading-relaxed rounded-xl px-3.5 py-2.5 max-w-[90%] whitespace-pre-wrap"
                  style={
                    m.role === 'user'
                      ? { marginLeft: 'auto', background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.25)', color: '#e2e8f0' }
                      : { background: 'rgba(0,255,159,0.03)', border: '1px solid rgba(0,255,159,0.12)', color: '#e2e8f0' }
                  }
                >
                  {m.content || (isLoading && i === messages.length - 1 ? '···' : '')}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="px-4 py-3 flex gap-2" style={{ borderTop: '1px solid rgba(0,229,255,0.12)' }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                disabled={isLoading}
                className="flex-1 bg-transparent text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none px-3 py-2 rounded-lg"
                style={{ border: '1px solid rgba(0,229,255,0.15)' }}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="btn-neon-solid px-4 py-2 rounded-lg font-mono text-xs tracking-wider disabled:opacity-40"
              >
                {t.send}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
