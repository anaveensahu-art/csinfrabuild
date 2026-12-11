import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Box, Pause, Play } from 'lucide-react'
import { useSite } from '../site'

function DrawingOverlay() {
  return <svg className="hero-dimensions" viewBox="0 0 1920 1200" fill="none" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="fadeLines" x1="0" x2="1"><stop stopColor="#e3f0ff" stopOpacity="0"/><stop offset=".33" stopColor="#e3f0ff" stopOpacity=".95"/><stop offset=".85" stopColor="#e3f0ff"/><stop offset="1" stopColor="#e3f0ff" stopOpacity="0"/></linearGradient>
    </defs>
    <g stroke="url(#fadeLines)" opacity=".48" strokeWidth="1">
      <path d="m846 684 736-491m-686 489 696-410M772 570h518m-429-74h352M932 444h375m-215-80h413m-660 360h640m-557 235h663" />
      <path d="M866 296h480M855 531h449m-353 85h533m-750 25h503m-426 199h858" strokeDasharray="7 7" />
    </g>
    <g stroke="currentColor" strokeWidth="1">
      <g opacity=".58">
        <path d="M1015 431v166m501-449v171m-669 327 87-59m-30-44v313m96-470v474m171-597v506m150-493v666" strokeDasharray="6 7" opacity=".75"/>
        <path d="m983 514 238-158m89-60 242-161M1015 470v98m501-408v77m-521 255h42m459-332h40"/>
        <path d="M975 598l541-361 412 138m-914 194v39l502-297 413 123" opacity=".6"/>
        <path d="M1489 237h240m-213-32v59m-372 430h147m-129-100v261M994 982h400" opacity=".58"/>
        <path d="m1010 501 10-18m491-314 10-18m-514 406h16m-8-8v16M1516 224v26m-13-13h26M1164 683v22m-11-11h22" strokeWidth="2"/>
      </g>
      <g opacity=".57"><path d="m1663 578-334 106v61l333-76m-340 5v96m340-217v152m-369 44 417-92M1321 744l-110 26"/><path d="M1321 629v246m-74-129h192M1256 743h18v-14m47-8v43m-21-20h42" strokeDasharray="6 7"/></g>
    </g>
    <g fill="currentColor" opacity=".92" fontSize="17" letterSpacing="1.4" textAnchor="middle" fontFamily="var(--mono)">
      <text transform="translate(1268 330) rotate(-33.5)">12.60 M</text>
      <text x="1660" y="224">+6.60 M</text>
    </g>
  </svg>
}
const chapters = [0, 14.25, 19.48, 27]

export function Hero() {
  const { t, open, lang } = useSite()
  const film = useRef<HTMLVideoElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const [scene, setScene] = useState(0)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)
  const desired = useRef(true)
  useEffect(() => {
    const el = film.current
    if (!el) return
    desired.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && desired.current) void el.play().catch(() => setPaused(true))
      else { el.pause(); setPaused(true) }
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const togglePlay = () => {
    const video = film.current
    if (!video) return
    desired.current = video.paused
    if (video.paused) void video.play().catch(() => setFailed(true))
    else video.pause()
  }
  const track = () => {
    const time = film.current?.currentTime || 0
    const index = time < chapters[1] ? 0 : time < chapters[2] ? 1 : 2
    const percent = 100 * (time - chapters[index]) / (chapters[index + 1] - chapters[index])
    progress.current?.style.setProperty('--film-progress', `${Math.min(percent, 100)}%`)
    setScene(index)
  }
  const chapterNames = [['Finished home','तैयार घर'], ['Site supervision','साइट की निगरानी'], ['From wireframe to reality','नक्शे से वास्तविकता तक']]
  return <section id="home" className="hero">
    <div className={`hero-film ${paused || failed ? 'is-paused' : ''} ${scene === 1 ? 'is-site' : ''}`}>
      <video ref={film} autoPlay playsInline muted loop disablePictureInPicture preload="auto" poster="./media/hero.webp" aria-hidden="true" onTimeUpdate={track} onPause={() => setPaused(true)} onPlay={() => setPaused(false)} onError={() => setFailed(true)} src="./media/architecture.mp4" />
      <DrawingOverlay />
    </div>
    <div className="hero-shade" />
    <div className="wrap hero-body">
      <div className="hero-copy">
        <p className="hero-badge"><span>{t('Civil Engineering','सिविल इंजीनियरिंग')}</span><b> • </b><span>{t('Architecture','आर्किटेक्चर')}</span><b> • </b><span>{t('Turnkey Construction','टर्नकी कंस्ट्रक्शन')}</span></p>
        {lang === 0 ? <>
          <h1><span>From the First Line </span><span>on the Map to the </span><span>Keys in Your Hand<i>.</i></span></h1>
          <p className="hero-translation" lang="hi">नक्शे की पहली रेखा से घर की चाबी तक।</p>
        </> : <>
          <h1><span>नक्शे की पहली </span><span>रेखा से घर की </span><span>चाबी तक<i>।</i></span></h1>
          <p className="hero-translation" lang="en">From the First Line on the Map to the Keys in Your Hand.</p>
        </>}
        <p className="hero-description">{t('Precision planning, Vastu-compliant 2D/3D designs, bank-approved estimates, and stage-by-stage supervised residential construction.', 'सटीक योजना, वास्तु-अनुकूल 2D/3D डिज़ाइन, बैंक-स्वीकृत अनुमान और हर चरण में इंजीनियर की निगरानी में घर का निर्माण।')}</p>
        <div className="hero-ctas flex items-center">
          <button className="btn primary" onClick={() => open({kind:'visit'})}>{t('Book a Site Visit', 'साइट विज़िट बुक करें')} <ArrowUpRight size={20}/></button>
          <a className="btn glass" href="#plot-lab"><Box size={20} strokeWidth={1.65} />{t('Try Interactive Plot Lab','इंटरैक्टिव प्लॉट लैब')}</a>
        </div>
      </div>
    </div>
    <div className="wrap hero-rail">
      {!failed && <div className="film-control" ref={progress}>
        <button type="button" className="play-toggle" onClick={togglePlay} aria-label={paused ? t('Play film','वीडियो चलाएँ') : t('Pause film','वीडियो रोकें')}>{paused ? <Play size={15} fill="currentColor"/> : <Pause size={15} fill="currentColor"/>}</button>
        <span className="scene-number">0{scene + 1}</span>
        <div className="scene-lines">
          {chapterNames.map((name, i) => <button key={i} onClick={() => { if (film.current) { film.current.currentTime = chapters[i]; track() } }} type="button" className={scene < i ? '' : scene === i ? 'playing' : 'played'} aria-label={name[lang]} title={name[lang]} aria-pressed={i === scene}><span /></button>)}
        </div>
        <span className="scene-total">03</span>
      </div>}
      <a href="#plot-lab" className="scroll-cue">{t('Scroll to explore','देखने के लिए स्क्रॉल करें')} <ArrowDown size={16} strokeWidth={1.6}/></a>
    </div>
  </section>
}
