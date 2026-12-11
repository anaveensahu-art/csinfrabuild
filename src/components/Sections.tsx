import { useState } from 'react'
import { ArrowUpRight, Camera, CheckCheck, CheckCircle2, ChevronLeft, ChevronRight, Download, FileText, Instagram, Layers, Minus, Play, Plus, ShieldCheck } from 'lucide-react'
import { contact, number, plans, questions, services, stories, useSite, workflow } from '../site'
import { SectionTitle, ServiceIcon, WhatsAppIcon } from './UI'

export function Services() {
  const { lang, t, open } = useSite()
  return <section className="section services-section" id="services">
    <div className="wrap">
      <SectionTitle label={t('Core services','मुख्य सेवाएँ')} title={t('From plans to handover','नक्शे से चाबी तक')} text={t('One team for your drawings, permissions, construction and interiors. Choose a single service or a complete turnkey build.', 'नक्शे, अनुमतियों, निर्माण और इंटीरियर के लिए एक टीम। एक सेवा चुनें या पूरा टर्नकी निर्माण कराएँ।')} />
      <div className="services-grid">
        {services.map((item,i) => <article id={`service-${i}`} className={`service-card service-${i} ${[1,8].includes(i) ? 'photo-service' : ''}`} key={item.title[0]} data-reveal>
          <div className="service-symbol"><ServiceIcon id={i} /><span>0{i+1}</span></div>
          <div className="service-copy"><h3>{item.title[lang]}</h3>
            {!lang && item.local && <small lang="hi">{item.local}</small>}
            <p>{item.body[lang]}</p>
          </div>
          <button className="text-link" onClick={() => open({kind:'quote', service:i, group:item.group})}>{t('Get Quote','कोटेशन लें')} <ArrowUpRight size={16}/></button>
        </article>)}
      </div>
    </div>
  </section>
}

function Comparison() {
  const { t } = useSite()
  const [split, setSplit] = useState(49)
  return <div className="compare" data-reveal>
    <img loading="lazy" src="./media/completed.webp" alt={t('Actual completed real-life building','बनकर तैयार वास्तविक घर')} draggable={false}/>
    <img loading="lazy" className="compare-drawing" style={{clipPath:`inset(0 ${100-split}% 0 0)`}} src="./media/elevation.webp" alt={t('3D architectural elevation render','3D आर्किटेक्चरल एलिवेशन रेंडर')} draggable={false}/>
    <span className="compare-tag left-tag" style={{opacity: split < 19 ? 0 : 1}}><Layers size={16}/>{t('3D Elevation','3D एलिवेशन')}</span>
    <span className="compare-tag right-tag" style={{opacity: split > 81 ? 0 : 1}}><Camera size={16}/>{t('Completed Build','तैयार घर')}</span>
    <div className="drag-line" style={{left: `${split}%`}}><span><ChevronLeft size={16}/><ChevronRight size={16}/></span></div>
    <input type="range" min="0" max="100" value={split} step=".1" onChange={e => setSplit(+e.target.value)} aria-label={t('Compare architectural render with completed building','डिज़ाइन और बने हुए घर की तुलना करें')} aria-valuetext={`${Math.round(split)}% ${t('3D render', '3D रेंडर')}`} />
  </div>
}

const updates = [
  {icon: WhatsAppIcon, name: ['Weekly WhatsApp updates','हर सप्ताह WhatsApp अपडेट'], sub: ['Photos and notes from your site engineer.', 'साइट इंजीनियर से फ़ोटो और विवरण।']},
  {icon: ShieldCheck, name: ['Quality checks','गुणवत्ता की जाँच'], sub: ['Steel and concrete checks with photo records.', 'सरिए और कंक्रीट की जाँच की तस्वीरें।']},
  {icon: FileText, name: ['Stage-wise billing','चरणवार भुगतान'], sub: ['See what’s complete and what’s due.', 'पूरा हुआ काम और देय राशि देखें।']},
]
function Tracking() {
  const { lang, t } = useSite()
  const [selection, select] = useState(0)
  return <div className="tracking" data-reveal>
    <div>
      <p className="eyebrow">{t('Client transparency','पारदर्शी प्रक्रिया')}</p>
      <h2>{t('Your site, on your phone','आपकी साइट, आपके फ़ोन पर')}<i>.</i></h2>
      <div className="tracking-list">
        {updates.map(({icon: Icon,name,sub},i) => <button key={i} aria-pressed={selection===i} onClick={() => select(i)}><Icon size={22}/><span>{name[lang]}<small>{sub[lang]}</small></span><ChevronRight size={18}/></button>)}
      </div>
    </div>
    <div className="tracker-preview">
      <div className="tracker-card" aria-live="polite">
        <div className="tracker-head">
          <span className="tracker-avatar"><ServiceIcon id={1} size={22}/></span>
          <div><b>CSInfra <span>/</span> {t('Site updates','साइट अपडेट')}</b><small>{t('Sample project • Week 08', 'उदाहरण प्रोजेक्ट • सप्ताह 08')}</small></div>
          <WhatsAppIcon size={23}/>
        </div>
        <div className="tracker-content" key={selection}>
          {selection === 0 && <>
            <img loading="lazy" src="./media/walkthrough.webp" alt={t('Engineers reviewing a drawing','ड्रॉइंग देखते इंजीनियर')} />
            <h3>{t('First floor layout complete','पहली मंज़िल का लेआउट पूरा')}</h3>
            <p>{t('The column positions match the drawings. Next up: slab reinforcement and inspection.', 'कॉलम की स्थिति ड्रॉइंग से मेल खाती है। अगला काम: स्लैब का सरिया और निरीक्षण।')}</p>
          </>}
          {selection === 1 && <>
            <div className="quality-photos"><img loading="lazy" src="./media/formwork.webp" alt={t('Steel check','सरिए की जाँच')}/><img loading="lazy" src="./media/rebar.webp" alt={t('Concrete check','कंक्रीट की जाँच')}/></div>
            <h3>{t('Slab quality record','स्लैब गुणवत्ता रिपोर्ट')}</h3>
            <p>{t('Reinforcement spacing checked. Concrete pour monitored and test samples logged.', 'सरियों की दूरी जाँची गई। कंक्रीट डालने की निगरानी हुई और नमूने दर्ज हुए।')}</p>
          </>}
          {selection === 2 && <><h3>{t('Stage 03 • Structure','चरण 03 • संरचना')}</h3><div className="sample-bill">
            <span>{t('Materials','सामग्री')}<b>₹1,84,000</b></span><span>{t('Labour','मज़दूरी')}<b>₹66,000</b></span><span>{t('Advance paid','जमा राशि')}<b>− ₹1,00,000</b></span><span>{t('Amount due','बकाया राशि')}<b>₹1,50,000</b></span>
          </div></>}
          <div className="timestamp">10:32 AM <CheckCheck size={15}/></div>
        </div>
      </div>
    </div>
  </div>
}

export function Portfolio() {
  const { lang, t, open } = useSite()
  return <>
    <section id="projects" className="section projects-section">
      <div className="wrap">
        <SectionTitle label={t('Project showcase','प्रोजेक्ट की झलक')} title={t('From render to reality','डिज़ाइन से हक़ीक़त तक')} text={t('Drag the divider to compare a 3D architectural elevation with the finished home.', '3D एलिवेशन और बनकर तैयार घर की तुलना करने के लिए बीच की रेखा खिसकाएँ।')}/>
        <Comparison />
        <Tracking />
      </div>
    </section>
    <section id="reels" className="section reels-section">
      <div className="wrap">
        <div className="reels-heading">
          <SectionTitle label={t('Site reels & photos','साइट रील्स और फ़ोटो')} title={t('On site','साइट पर')} />
          <a className="text-link" href={contact.instagram} target="_blank" rel="noreferrer"><Instagram size={17}/>{t('Instagram Reels','इंस्टाग्राम रील्स')}<ArrowUpRight size={16}/></a>
        </div>
        <div className="story-grid" data-reveal>
          {stories.map(({title,src,video},i) => <button key={src} className="story" onClick={() => open({kind:'reel',index:i})}>
            <img src={`./media/${src}.webp`} loading="lazy" alt=""/>
            <span className="story-type">{video ? <Play size={16} fill="currentColor"/> : <Camera size={17}/>}</span>
            <span className="story-label">{title[lang]} <ArrowUpRight size={16}/></span>
          </button>)}
        </div>
      </div>
    </section>
  </>
}

export function Library() {
  const { t,open } = useSite()
  return <section id="library" className="section library-section paper-grid">
    <div className="wrap">
      <SectionTitle label={t('Free sample library','मुफ़्त सैंपल लाइब्रेरी')} title={t('Naksha & BOQ samples','नक्शा और BOQ के सैंपल')} text={t('Explore four common plot sizes. Each PDF includes a floor plan and an itemised sample construction estimate.', 'चार लोकप्रिय प्लॉट आकार देखें। हर PDF में फ्लोर प्लान और निर्माण के मदवार अनुमान का उदाहरण है।')}/>
      <div className="plan-grid">
        {plans.map(({w,d,beds,baths},i) => <article key={w*d} className="plan-card" data-reveal>
          <button className="plan-image" onClick={() => open({kind:'plan',index:i})} aria-label={`${t('Preview floor plan','फ़्लोर प्लान देखें')}: ${w} × ${d} ft`}>
            <img width="720" height="855" loading="lazy" src={`./plans/${w}x${d}.webp`} alt={`${w} × ${d} ft ${t('floor plan', 'फ़्लोर प्लान')}`}/>
            <span><ArrowUpRight size={16}/></span>
          </button>
          <div className="plan-info">
            <div className="flex justify-between items-center"><h3>{w} × {d} <span>ft</span></h3><span className="bhk">{beds} BHK</span></div>
            <p>{number((w-6)*(d-8))} {t('sq ft built-up','वर्ग फुट निर्मित')} <b>·</b> {baths} {t(baths === 1 ? 'bath' : 'baths','बाथरूम')}</p>
            <button onClick={() => open({kind:'sample',index:i})}><Download size={18}/>{t('Download Sample Naksha & BOQ PDF','सैंपल नक्शा और BOQ PDF डाउनलोड करें')}</button>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

export function Process() {
  const { lang, t } = useSite()
  const [active, setActive] = useState(0)
  return <section id="process" className="section process-section">
    <div className="wrap">
      <SectionTitle label={t('Our process','हमारी प्रक्रिया')} title={t('Seven stages to your keys','चाबी तक सात चरण')}/>
      <div className="process-layout" data-reveal>
        <div className="step-row">
          {workflow.map(([name],i) => <button key={i} className={active === i ? 'selected-step' : ''} onClick={() => setActive(i)} aria-pressed={active === i}><span>0{i+1}</span><b>{name[lang]}</b></button>)}
        </div>
        <div className="step-note" aria-live="polite"><CheckCircle2 size={22}/><p key={active}>{workflow[active][1][lang]}</p>
          <div className="step-arrows"><button aria-label={t('Previous stage','पिछला चरण')} onClick={() => setActive((active+6)%7)}><ChevronLeft size={17}/></button><button aria-label={t('Next stage','अगला चरण')} onClick={() => setActive((active+1)%7)}><ChevronRight size={17}/></button></div>
        </div>
      </div>
    </div>
  </section>
}

export function FAQ() {
  const { lang, t, open } = useSite()
  const [active, setActive] = useState(0)
  return <section id="faq" className="section faq-section">
    <div className="wrap faq-layout">
      <div>
        <SectionTitle label={t('Rajnandgaon & surrounding areas','राजनांदगांव और आसपास के क्षेत्र')} title={t('Common questions','अक्सर पूछे जाने वाले सवाल')}/>
        <button className="text-link" onClick={() => open({kind:'consultation'})}>{t('Ask an engineer','इंजीनियर से पूछें')}<ArrowUpRight size={17}/></button>
      </div>
      <div className="questions" data-reveal>
        {questions.map(([q,a],i) => <div className="question" key={q[0]}>
          <button aria-expanded={active===i} aria-controls={`answer-${i}`} onClick={() => setActive(active === i ? -1 : i)}>{q[lang]}{i === active ? <Minus size={19}/> : <Plus size={19}/>}</button>
          <div className={`answer ${active===i ? 'answer-open':''}`} id={`answer-${i}`} aria-hidden={active!==i}><div><p>{a[lang]}</p></div></div>
        </div>)}
      </div>
    </div>
  </section>
}
