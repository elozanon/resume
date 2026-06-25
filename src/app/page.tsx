import { LanguageProvider } from '@/context/LanguageContext'
import ScrollProgress from '@/components/ScrollProgress'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Approach from '@/components/Approach'
import Ventures from '@/components/Ventures'
import Capabilities from '@/components/Capabilities'
import Education from '@/components/Education'
import Recognition from '@/components/Recognition'
import Testimonials from '@/components/Testimonials'
import Now from '@/components/Now'
import Footer from '@/components/Footer'
import EdgarAI from '@/components/EdgarAI'

export default function Home() {
  return (
    <LanguageProvider>
      <main className="bg-[#050510] min-h-screen">
        <ScrollProgress />
        <Nav />
        <Hero />
        <About />
        <Experience />
        <Approach />
        <Ventures />
        <Capabilities />
        <Education />
        <Recognition />
        <Testimonials />
        <Now />
        <Footer />
        <EdgarAI />
      </main>
    </LanguageProvider>
  )
}
