import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Instagram, MapPin, Menu, Phone, X } from 'lucide-react'
import { contact, inquiry, services, useSite, whatsapp } from '../site'
import { Brand, ServiceIcon, WhatsAppIcon } from './UI'

const resources = [
  ['library', 'Free Naksha & BOQ', 'मुफ़्त नक्शा और BOQ'],
  ['process', 'Our Process', 'हमारी प्रक्रिया'],
  ['reels', 'Site Reels', 'साइट रील्स'],
]

export function Header() {
  const { lang, setLang, t, open } = useSite()
  const [menu, setMenu] = useState('')
  const [mobile, setMobile] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const close = () => { setMenu(''); setMobile(false) }
  const toggle = (name: string) => setMenu(m => m === name ? '' : name)

  useEffect(() => {
    const anchors = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    const scroll = () => {
      setScrolled(window.scrollY > 35)
      let section = 'home'
      for (const item of anchors) if (item.getBoundingClientRect().top < 175) section = item.id
      setActive(section)
    }
    const outside = (e: Event) => { if (e.target instanceof Node && !nav.current?.contains(e.target)) close() }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', key)
    }
  }, [])

  const quote = () => { close(); open({ kind: 'quote' }) }
  const link = (id: string, name: string) => <a href={`#${id}`} className={`nav-link ${active === id ? 'active' : ''}`} onClick={close} aria-current={active === id ? 'location' : undefined}>{name}</a>
  return <header ref={nav} className={`site-header ${scrolled || mobile ? 'solid' : ''}`}>
    <div className="wrap nav-wrap">
      <div onClick={close}><Brand /></div>
      <nav aria-label={t('Main navigation', 'मुख्य नेविगेशन')} id="main-menu" className={mobile ? 'main-nav mobile-open' : 'main-nav'}>
        {link('home', t('Home', 'होम'))}
        <div className="nav-group">
          <button className={`nav-link ${active === 'services' ? 'active' : ''}`} onClick={() => toggle('services')} aria-expanded={menu === 'services'}>{t('Services', 'सेवाएँ')} <ChevronDown size={14} /></button>
          {menu === 'services' && <div className="dropdown service-dropdown">
            <a className="drop-lead" href="#services" onClick={close}>{t('All services', 'सभी सेवाएँ')} <ArrowUpRight size={16} /></a>
            {services.map((service, i) => <a key={i} href={`#service-${i}`} onClick={close}><ServiceIcon id={i} size={22}/>{service.title[lang]}</a>)}
          </div>}
        </div>
        {link('plot-lab', t('Plot Lab', 'प्लॉट लैब'))}
        {link('projects', t('Projects', 'प्रोजेक्ट'))}
        <div className="nav-group">
          <button className={`nav-link ${resources.some(([key]) => key === active) ? 'active' : ''}`} onClick={() => toggle('resources')} aria-expanded={menu === 'resources'}>{t('Resources', 'संसाधन')} <ChevronDown size={14} /></button>
          {menu === 'resources' && <div className="dropdown">
            {resources.map(([id, en, hi]) => <a key={id} href={`#${id}`} onClick={close}>{t(en, hi)} <ArrowUpRight size={15} /></a>)}
          </div>}
        </div>
        {link('faq', t('FAQs', 'सवाल'))}
        <button className="btn primary mobile-quote" onClick={quote}>{t('Get a Quote', 'कोटेशन लें')} <ArrowUpRight size={17} /></button>
      </nav>
      <div className="nav-actions flex items-center">
        <div className="language" role="group" aria-label="Language / भाषा">
          <button lang="en" onClick={() => setLang(0)} aria-pressed={lang === 0} aria-label="EN — English">EN</button><span aria-hidden="true"/>
          <button lang="hi" onClick={() => setLang(1)} aria-pressed={lang === 1} aria-label="हिं — हिंदी">हिं</button>
        </div>
        <button className="btn header-quote" onClick={quote}>{t('Get a Quote', 'कोटेशन लें')} <ArrowUpRight size={18} /></button>
        <button className="hamburger" aria-label={t('Toggle menu', 'मेन्यू')} aria-expanded={mobile} aria-controls="main-menu" onClick={() => { setMenu(''); setMobile(m => !m) }}>{mobile ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>
}

export function SocialDock() {
  const { lang, t } = useSite()
  return <aside className="social-dock" aria-label={t('Quick contact', 'सीधे संपर्क करें')}>
    <a className="social-insta" href={contact.instagram} aria-label={t('Instagram reels', 'इंस्टाग्राम रील्स')} target="_blank" rel="noreferrer"><Instagram size={23} strokeWidth={1.85}/></a>
    <a className="social-wa" href={whatsapp(inquiry[lang])} aria-label={t('Chat on WhatsApp', 'WhatsApp पर चैट करें')} target="_blank" rel="noreferrer"><WhatsAppIcon size={26} /></a>
  </aside>
}

export function Footer() {
  const { t, lang, open } = useSite()
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-book" data-reveal>
        <h2>{t('Let’s discuss your plot', 'अपने प्लॉट पर चर्चा करें')}<i>.</i></h2>
        <button className="btn primary" onClick={() => open({kind:'visit'})}>{t('Book a Site Visit','साइट विज़िट बुक करें')} <ArrowUpRight size={19}/></button>
      </div>
      <div className="footer-inner">
        <div className="footer-contact">
          <Brand />
          <address><MapPin size={18} />{contact.address[lang]}</address>
          <div className="flex flex-col gap-2.5">
            {contact.phones.map(({ phone, display }) => (
              <a key={phone} href={`tel:+${phone}`} className="call-link"><Phone size={17}/> {display}</a>
            ))}
          </div>
          <div className="flex gap-5 flex-wrap">
            <a href={whatsapp(inquiry[lang])} target="_blank" rel="noreferrer"><WhatsAppIcon size={17}/>WhatsApp</a>
            <a href={contact.instagram} target="_blank" rel="noreferrer"><Instagram size={17}/>Instagram</a>
          </div>
        </div>
        <div className="footer-services"><h3>{t('Services','सेवाएँ')}</h3>
          <div>{services.map((s, i) => <a key={s.title[0]} href={`#service-${i}`}>{s.title[lang]}</a>)}</div>
        </div>
        <div className="footer-nav"><h3>{t('Explore', 'देखें')}</h3>
          <a href="#plot-lab">{t('Plot Lab','प्लॉट लैब')}</a>
          <a href="#projects">{t('Projects','प्रोजेक्ट')}</a>
          {resources.map(([id, en, hi]) => <a key={id} href={`#${id}`}>{t(en, hi)}</a>)}
          <a href="#faq">{t('FAQs','सवाल')}</a>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} CSInfra Build. {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}</div>
    </div>
  </footer>
}
