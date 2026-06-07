import type { Metadata } from 'next'
import { Orbitron, Space_Mono, Inter } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '700'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Edgar Lozano Nieto | AI & Strategy Executive',
  description:
    'AI and strategy executive delivering $50M+ MXN P&L impact through ML systems, data infrastructure, and commercial decision automation at billion-dollar scale.',
  openGraph: {
    title: 'Edgar Lozano Nieto | AI & Strategy Executive',
    description:
      '$50M+ MXN P&L impact from AI systems that replaced guesswork in demand, inventory, and commercial decisions.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${spaceMono.variable} ${inter.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
