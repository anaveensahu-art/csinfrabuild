import { useEffect, useState } from 'react'
import { SiteContext, type DialogMode, type Language } from './site'
import { Header, Footer, SocialDock } from './components/Shell'
import { Hero } from './components/Hero'
import { Workspace } from './components/Workspace'
import { Services, Portfolio, Library, Process, FAQ } from './components/Sections'
import { Dialogs } from './components/Dialogs'
import './App.css'

function App() {
  const [lang, setLang] = useState<Language>(() => {
    try { return localStorage.getItem('csinfra-lang') === 'hi' ? 1 : 0 } catch { return 0 }
  })
  const [dialog, open] = useState<DialogMode | null>(null)
  const t = (en: string, hi: string) => lang === 0 ? en : hi

  useEffect(() => {
    const code = lang ? 'hi' : 'en'
    document.documentElement.lang = code
    document.title = lang ? 'सीएसइन्फ्रा बिल्ड — आर्किटेक्चर, सिविल इंजीनियरिंग और टर्नकी निर्माण' : 'CSInfra Build — Architecture, Civil Engineering & Turnkey Construction'
    try { localStorage.setItem('csinfra-lang', code) } catch { /* Storage is optional. */ }
  }, [lang])

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('revealed')
          observer.unobserve(target)
        }
      })
    }, { rootMargin: '0px 0px 5% 0px' })
    targets.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <SiteContext.Provider value={{ lang, setLang, t, open }}>
      <a href="#plot-lab" className="skip-link">{t('Skip to planning tools', 'प्लानिंग टूल्स पर जाएँ')}</a>
      <Header />
      <main>
        <Hero />
        <Workspace />
        <Services />
        <Portfolio />
        <Library />
        <Process />
        <FAQ />
      </main>
      <Footer />
      <SocialDock />
      {dialog && <Dialogs mode={dialog} />}
    </SiteContext.Provider>
  )
}

export default App
