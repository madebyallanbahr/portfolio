import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useI18n } from './i18n'
import { useScrollSpy } from './hooks/useScrollSpy'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import NoiseOverlay from './components/common/NoiseOverlay'
import CustomCursor from './components/common/CustomCursor'
import Marquee from './components/common/Marquee'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'

export default function App() {
  const activeSection = useScrollSpy()
  const mainRef = useRef<HTMLDivElement>(null)
  const { t } = useI18n()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const sections = mainRef.current?.querySelectorAll('.section')
    if (!sections) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target.querySelectorAll('h2, h3, p, .container > div'),
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
                overwrite: true,
              }
            )
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <CustomCursor />
      <NoiseOverlay />
      <Header activeSection={activeSection} />

      <main ref={mainRef}>
        <Hero />
        <Marquee text={t.marquees.about} />
        <About />
        <Marquee text={t.marquees.experience} reverse />
        <Experience />
        <Marquee text={t.marquees.projects} />
        <Projects />
        <Marquee text={t.marquees.education} reverse />
        <Education />
        <Marquee text={t.marquees.contact} />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
