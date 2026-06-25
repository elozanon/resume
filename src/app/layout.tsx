import type { Metadata } from 'next'
import { Orbitron, Space_Mono, Inter } from 'next/font/google'
import { cvData } from '@/lib/cvData'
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
  // TODO: update to the production domain once one is registered/deployed
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3002'),
  title: 'Edgar Lozano Nieto | AI & Strategy Executive',
  description:
    'AI and strategy executive delivering $50M+ MXN P&L impact through ML systems, data infrastructure, and commercial decision automation at billion-dollar scale.',
  openGraph: {
    title: 'Edgar Lozano Nieto | AI & Strategy Executive',
    description:
      '$50M+ MXN P&L impact from AI systems that replaced guesswork in demand, inventory, and commercial decisions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Edgar Lozano Nieto | AI & Strategy Executive',
    description:
      '$50M+ MXN P&L impact from AI systems that replaced guesswork in demand, inventory, and commercial decisions.',
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: cvData.identity.name,
  jobTitle: cvData.identity.currentTitle.en,
  worksFor: { '@type': 'Organization', name: cvData.identity.currentCompany },
  email: `mailto:${cvData.identity.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mexico City',
    addressCountry: 'MX',
  },
  description:
    'AI and strategy executive delivering $50M+ MXN P&L impact through ML systems, data infrastructure, and commercial decision automation at billion-dollar scale.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${spaceMono.variable} ${inter.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
