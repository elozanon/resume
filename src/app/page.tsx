import { LanguageProvider } from '@/context/LanguageContext'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Capabilities from '@/components/Capabilities'
import Education from '@/components/Education'
import Recognition from '@/components/Recognition'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <LanguageProvider>
      <main className="bg-[#050510] min-h-screen">
        <Nav />
        <Hero />
        <About />
        <Experience />
        <Capabilities />
        <Education />
        <Recognition />
        <Footer />
      </main>
    </LanguageProvider>
  )
}
