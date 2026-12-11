import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronLeft, ChevronRight, Download, LoaderCircle, Phone, X } from 'lucide-react'
import { contact, groups, plans, services, stories, useSite, whatsapp, type Booking, type DialogMode } from '../site'
import { ServiceIcon, WhatsAppIcon } from './UI'

const labels = {
  visit: ['Book a Site Visit', 'साइट विज़िट बुक करें'], quote: ['Get a Quote', 'कोटेशन लें'],
  consultation: ['Engineer Consultation', 'इंजीनियर से परामर्श'], boq: ['Request a Detailed BOQ', 'विस्तृत BOQ माँगें'],
}
const floorOptions = ['G','G+1','G+2','G+3']

async function getSheet(path: string) {
  try {
    const file = await fetch(path, {cache:'force-cache',signal:AbortSignal.timeout(7500)})
    if (file.ok && file.headers.get('content-type')?.includes('application/pdf')) {
      return URL.createObjectURL(await file.blob())
    }
  } catch { /* Keep the direct PDF link available as a fallback. */ }
  return path
}

async function submitLead(data: Record<string, string | number>) {
  try {
    const response = await fetch('/api/inquiry', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data), signal:AbortSignal.timeout(8000)})
    if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
      const result = await response.json()
      return result.received === true
    }
  } catch { /* A direct hand-off is available even when the receiver is unavailable. */ }
  return false
}
function mobileValue(input: string) {
  let digits = input.replace(/\D/g, '')
  if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2)
  if (digits.length === 11 && digits[0] === '0') digits = digits.slice(1)
  return digits.slice(0, 10)
}
function sessionField(key: string) {
  try { return sessionStorage.getItem(`csinfra-${key}`) || '' } catch { return '' }
}
function ContactForm({ mode }: { mode: Booking | {kind:'sample'; index:number} }) {
  const { lang, t, open } = useSite()
  const sample = mode.kind === 'sample' ? plans[mode.index] : null
  const booking = mode.kind !== 'sample' ? mode : null
  const [step, setStep] = useState(booking ? 1 : 3)
  const [group, setGroup] = useState(booking?.group ?? -1)
  const [location, setLocation] = useState('')
  const [area, setArea] = useState(booking?.area?.toString() || '')
  const [floors, setFloors] = useState(booking?.floors ?? 0)
  const [name,setName] = useState(() => sessionField('name'))
  const [mobile,setMobile] = useState(() => sessionField('mobile'))
  const [channel,setChannel] = useState('WhatsApp')
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  const [done,setDone] = useState<'sent'|'ready'|''>('')
  const stepRef = useRef<HTMLDivElement>(null)
  const planKey = sample ? `${sample.w}x${sample.d}` : ''
  const pdf = `./plans/${planKey}.pdf`
  const pdfName = `CSInfra-${planKey}-Naksha-BOQ.pdf`
  const service = booking?.service !== undefined && group === booking.group ? services[booking.service].title : groups[group]
  const summary = sample ? `${sample.w} × ${sample.d} ft` : service?.[lang]
  const floorLabel = floorOptions[floors]
  const title = booking ? labels[booking.kind][lang] : t('Unlock your sample PDF','सैंपल PDF डाउनलोड करें')
  const details = booking?.kind === 'boq' && (booking.area !== +area || booking.floors !== floors) ? '' : booking?.details || ''
  const message = [t('Hello CSInfra Build,','नमस्ते सीएसइन्फ्रा बिल्ड,'), title, summary, `${location.trim()} • ${area} sq ft • ${floorLabel}`,details,`${name.trim()} • +91 ${mobile}`,`${t('Preferred contact','संपर्क का तरीका')}: ${channel}`].filter(Boolean).join('\n')
  const move = (to:number) => {
    setError(''); setStep(to)
    requestAnimationFrame(() => stepRef.current?.querySelector<HTMLInputElement>('input')?.focus())
  }
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    if (step === 1) {
      if (group === -1) {setError(t('Select a service to continue.', 'आगे बढ़ने के लिए सेवा चुनें।')); return}
      move(2); return
    }
    if (step === 2) {
      if (location.trim().length < 2) {setError(t('Enter the area or city of your plot.', 'अपने प्लॉट का क्षेत्र या शहर लिखें।')); return}
      if (!(+area >= 1) || +area > 1000000) {setError(t('Enter a plot size between 1 and 10,00,000 sq ft.', 'प्लॉट का आकार 1 से 10,00,000 वर्ग फुट तक भरें।')); return}
      move(3); return
    }
    if (name.trim().length < 2 || !/\p{L}/u.test(name)) {setError(t('Enter your name.', 'कृपया अपना नाम भरें।')); return}
    if (!/^[6-9]\d{9}$/.test(mobile)) {setError(t('Enter a valid 10-digit Indian mobile number.', 'मान्य 10 अंकों का भारतीय मोबाइल नंबर भरें।')); return}
    setBusy(true); setError('')
    const common = {name:name.trim(),mobile,channel,kind:mode.kind,language:lang?'hi':'en'}
    const [received, fileUrl] = await Promise.all([
      submitLead(sample ? {...common, plan:planKey} : {...common, service:service?.[0], location:location.trim(), area:+area, floors:floorLabel, details}),
      sample ? getSheet(pdf) : Promise.resolve(''),
    ])
    try { sessionStorage.setItem('csinfra-name',name.trim());sessionStorage.setItem('csinfra-mobile',mobile) } catch { /* Private browsing. */ }
    if (sample && stepRef.current) {
      const link = document.createElement('a')
      link.href = fileUrl
      link.download = pdfName
      stepRef.current.append(link)
      link.click()
      link.remove()
    }
    if (fileUrl.startsWith('blob:')) window.setTimeout(() => URL.revokeObjectURL(fileUrl), 30000)
    setBusy(false); setDone(received ? 'sent' : 'ready')
  }
  if (done) return <div className="modal-inner success-screen">
    <CheckCircle2 className="success-mark" size={50} strokeWidth={1.55}/>
    <h2 id="dialog-title">{sample ? t('Your PDF is ready','आपकी PDF तैयार है') : done === 'sent' ? t('Request received','अनुरोध मिल गया') : t('Your request is ready','आपका अनुरोध तैयार है')}</h2>
    {sample ? <>
      <p>{summary} · {t('Floor plan and item-wise construction estimate. If your download did not start, use the button below.', 'फ़्लोर प्लान और मदवार निर्माण अनुमान। यदि डाउनलोड शुरू नहीं हुआ, तो नीचे बटन दबाएँ।')}</p>
      <a className="btn primary" href={pdf} download={pdfName}><Download size={18}/>{t('Download PDF', 'PDF डाउनलोड करें')}</a>
      <a className="edit-details" href={whatsapp(t(`Hello CSInfra, I’m ${name.trim()}. I would like to discuss the ${summary} sample plan and BOQ.`, `नमस्ते सीएसइन्फ्रा, मेरा नाम ${name.trim()} है। मुझे ${summary} सैंपल नक्शे और BOQ पर चर्चा करनी है।`))} target="_blank" rel="noreferrer">{t('Discuss this plan on WhatsApp','WhatsApp पर इस नक्शे की चर्चा करें')}</a>
    </> : <>
      <p>{done === 'sent' ? t(`Thank you, ${name.trim()}. Your request has been submitted. We’ll confirm the details by ${channel === 'Call' ? 'phone' : 'WhatsApp'}.`, `धन्यवाद, ${name.trim()}। आपका अनुरोध दर्ज हुआ। हम ${channel === 'Call' ? 'फ़ोन' : 'WhatsApp'} पर विवरण की पुष्टि करेंगे।`) : t(`Send the details below to our team on WhatsApp to complete your request. We’ve included your preference for ${channel === 'Call' ? 'a callback' : 'WhatsApp'}.`, `अनुरोध पूरा करने के लिए नीचे दी गई जानकारी WhatsApp पर भेजें। आपकी ${channel === 'Call' ? 'कॉल' : 'WhatsApp'} की पसंद दर्ज है।`)}</p>
      <div className="request-summary"><b>{summary}</b><span>{location} • {area} sq ft • {floorLabel}</span><span>{name} • +91 {mobile}</span></div>
      <a href={whatsapp(message)} className="btn primary" target="_blank" rel="noreferrer"><WhatsAppIcon size={19}/>{done === 'sent' ? t('Chat on WhatsApp','WhatsApp पर चैट करें') : t('Send via WhatsApp','WhatsApp पर भेजें')} <ArrowUpRight size={17}/></a>
      {channel === 'Call' && <a href={`tel:+${contact.phone}`} className="text-link"><Phone size={16}/>{t('Call the office now','अभी कार्यालय फ़ोन करें')}</a>}
      {done === 'ready' && <button className="edit-details" onClick={() => setDone('')}>{t('Edit details','विवरण बदलें')}</button>}
    </>}
    <button className="text-link" onClick={() => open(null)}>{t('Close','बंद करें')}</button>
  </div>

  return <form className="modal-inner" onSubmit={submit} noValidate>
    <p className="eyebrow">{sample ? `${summary} • ${sample.beds} BHK` : t(`Step 0${step} / 03`,`चरण 0${step} / 03`)}</p>
    <h2 id="dialog-title">{title}</h2>
    {booking && <div className="step-progress" aria-hidden="true">{[1,2,3].map(i => <span key={i} className={i<=step ? 'filled' : ''}/>)}</div>}
    {sample && <p className="form-sub">{t('Enter your details to download the free sample Naksha and item-wise BOQ.', 'मुफ़्त सैंपल नक्शा और मदवार BOQ डाउनलोड करने के लिए जानकारी भरें।')}</p>}
    {booking && service && (step > 1 || booking.service !== undefined) && <div className="selected-service"><Check size={15}/>{summary}</div>}
    <div key={step} className="form-page" ref={stepRef} onChange={() => setError('')}>
      {step === 1 && <fieldset>
        <legend>{t('Select a service','सेवा चुनें')}</legend>
        <div className="pick-service">{groups.map((g,i) => <button type="button" key={g[0]} aria-pressed={group === i} onClick={() => {setGroup(i);setError('')}}><ServiceIcon id={[0,1,6,7,5][i]} size={24}/>{g[lang]}<span>{group === i && <Check size={13}/>}</span></button>)}</div>
      </fieldset>}
      {step === 2 && <>
        <label>{t('Plot location','प्लॉट का स्थान')}<input value={location} onChange={e => setLocation(e.target.value)} autoComplete="address-level2" maxLength={120} placeholder={t('Area, city or village','क्षेत्र, शहर या गाँव')} required /></label>
        <label>{t('Plot size (sq ft)','प्लॉट का आकार (वर्ग फुट)')}<input type="number" inputMode="decimal" min={1} max={1000000} step="any" value={area} onChange={e => setArea(e.target.value)} placeholder={t('e.g. 1500','जैसे 1500')} required /></label>
        <fieldset><legend>{t('Planned floors','प्रस्तावित मंज़िलें')}</legend><div className="modal-options">{floorOptions.map((f,i) => <button key={f} type="button" onClick={() => setFloors(i)} aria-pressed={floors === i}>{f}</button>)}</div></fieldset>
      </>}
      {step === 3 && <>
        <label>{t('Name','नाम')}<input autoComplete="name" placeholder={t('Your full name','आपका पूरा नाम')} value={name} maxLength={75} required onChange={e => setName(e.target.value)}/></label>
        <label>{sample ? t('WhatsApp number','WhatsApp नंबर') : t('Mobile number','मोबाइल नंबर')}<span className="phone-input"><span>+91</span><input type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" placeholder={t('10-digit number','10 अंकों का नंबर')} value={mobile} onChange={e => setMobile(mobileValue(e.target.value))} required /></span></label>
        {!sample && <fieldset><legend>{t('Preferred contact','संपर्क का तरीका')}</legend><div className="modal-options"><button type="button" aria-pressed={channel === 'WhatsApp'} onClick={() => setChannel('WhatsApp')}><WhatsAppIcon size={17}/> WhatsApp</button><button type="button" aria-pressed={channel === 'Call'} onClick={() => setChannel('Call')}><Phone size={16}/>{t('Call','कॉल')}</button></div></fieldset>}
        <small>{t('We use your details only to follow up on this request.', 'आपकी जानकारी का उपयोग केवल इस अनुरोध के संबंध में किया जाएगा।')}</small>
      </>}
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="modal-actions">
      {step>1 && !sample && <button type="button" className="btn back-btn" disabled={busy} onClick={() => move(step-1)}><ArrowLeft size={17}/>{t('Back','पीछे')}</button>}
      <button type="submit" disabled={busy} className="btn primary">{sample ? t('Download Free PDF','मुफ़्त PDF डाउनलोड करें') : step < 3 ? t('Continue','आगे बढ़ें') : t('Submit Request','अनुरोध भेजें')}{busy ? <LoaderCircle className="animate-spin" size={18}/> : sample ? <Download size={18}/> : <ArrowRight size={18}/>}</button>
    </div>
  </form>
}

function PlanViewer({ index }: {index:number}) {
  const { t, open } = useSite()
  const { w, d, beds } = plans[index]
  return <div className="modal-inner plan-preview">
    <p className="eyebrow">{t('Sample floor plan','सैंपल फ़्लोर प्लान')}</p>
    <h2 id="dialog-title">{w} × {d} ft · {beds} BHK</h2>
    <img src={`./plans/${w}x${d}.webp`} width="720" height="855" alt={`${w} × ${d} ft ${t('floor plan', 'फ़्लोर प्लान')}`} />
    <button className="btn primary" onClick={() => open({kind:'sample',index})}><Download size={18}/>{t('Download Sample Naksha & BOQ PDF','सैंपल नक्शा और BOQ PDF डाउनलोड करें')}</button>
  </div>
}

function StoryViewer({ start }: {start:number}) {
  const { t, lang } = useSite()
  const [index, setIndex] = useState(start)
  const story = stories[index]
  const turn = (delta: number) => setIndex(i => (i+delta+stories.length)%stories.length)
  useEffect(() => {
    const keyboard = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLVideoElement) return
      if (e.key === 'ArrowLeft') turn(-1)
      if (e.key === 'ArrowRight') turn(1)
    }
    window.addEventListener('keydown',keyboard)
    return () => window.removeEventListener('keydown',keyboard)
  }, [])
  return <div className="viewer">
    <div className="viewer-media" key={story.src}>{story.video ? <video playsInline autoPlay muted controls src={`./media/${story.src}.mp4`} poster={`./media/${story.src}.webp`}/> : <img src={`./media/${story.src}.webp`} alt={story.title[lang]}/>}</div>
    <div className="viewer-info"><div><h2 id="dialog-title">{story.title[lang]}</h2><p>{story.body[lang]}</p></div>
      <div className="step-arrows"><button onClick={() => turn(-1)} aria-label={t('Previous image','पिछली फ़ोटो')}><ChevronLeft size={18}/></button><button onClick={() => turn(1)} aria-label={t('Next image','अगली फ़ोटो')}><ChevronRight size={18}/></button></div>
    </div>
  </div>
}
export function Dialogs({mode}: {mode: DialogMode}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { t, open } = useSite()
  useEffect(() => {
    const el = dialog.current
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    el?.showModal()
    return () => {el?.close();document.body.style.overflow=original}
  }, [])
  return <dialog className={`site-dialog ${mode.kind==='reel' ? 'reel-dialog' : ''}`} ref={dialog} onClick={e => { if (e.target === e.currentTarget) open(null) }} onCancel={() => open(null)} aria-labelledby="dialog-title">
    <button className="modal-close" onClick={() => open(null)} aria-label={t('Close dialog','बंद करें')}><X size={19}/></button>
    {mode.kind === 'reel' ? <StoryViewer start={mode.index}/> : mode.kind === 'plan' ? <PlanViewer index={mode.index}/> : <ContactForm mode={mode}/>}
  </dialog>
}
