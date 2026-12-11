import { useId, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Calculator, DraftingCompass, Info, Landmark } from 'lucide-react'
import { money, number, useSite } from '../site'
import { SectionTitle } from './UI'

const directions = [['North','उत्तर'],['South','दक्षिण'],['East','पूर्व'],['West','पश्चिम']]
const levels = ['G', 'G+1', 'G+2']
const tiers = [['Standard', 'मानक'], ['Premium', 'प्रीमियम'], ['Luxury', 'लग्ज़री']]
const rates = [[1750,2050],[2150,2550],[2800,3600]]
const tabs = [
  { label: ['Interactive Plot Lab','इंटरैक्टिव प्लॉट लैब'], short: ['Plot Lab','प्लॉट लैब'], icon: DraftingCompass },
  { label: ['Cost & Area Estimator','लागत और क्षेत्र अनुमान'], short: ['Cost','लागत'], icon: Calculator },
  { label: ['Home Loan & EMI','होम लोन और EMI'], short: ['EMI','EMI'], icon: Landmark },
]
function Field({ label, value, change, unit, min = 0, max = 1e9, prefix = false }: {label: string; value: string; change: (v: string) => void; unit: string; min?: number; max?: number; prefix?: boolean}) {
  const id = useId()
  return <div className="lab-field"><label htmlFor={id}>{label}</label>
    <div className="unit-field">{prefix && <span>{unit}</span>}<input id={id} inputMode="decimal" type="number" min={min} max={max} step="any" value={value} onChange={e => change(e.target.value)} onWheel={e => e.currentTarget.blur()} />{!prefix && <span>{unit}</span>}</div>
  </div>
}
function Switch({ label, options, value, onChange }: {label: string; options: string[]; value: number; onChange: (index: number) => void}) {
  return <fieldset className="lab-field"><legend>{label}</legend><div className="segmented">{options.map((option, i) => <button type="button" key={option} aria-pressed={i === value} onClick={() => onChange(i)}>{option}</button>)}</div></fieldset>
}
function Metric({ label, children }: { label: string; children: ReactNode }) {
  return <div className="metric"><small>{label}</small><strong>{children}</strong></div>
}
function SiteDiagram({ width, depth, dir }: {width: number; depth: number; dir: number}) {
  const { t, lang } = useSite()
  const wide = dir > 1
  const plotW = wide ? depth : width
  const plotH = wide ? width : depth
  const scale = Math.min(314 / plotW, 193 / plotH)
  const w = plotW * scale, h = plotH * scale
  const x = 300 - w/2 + (dir === 2 ? -16 : dir === 3 ? 16 : 0)
  const y = 177 - h/2 + (dir === 0 ? 7 : dir === 1 ? -7 : 0)
  const innerW = w - (wide ? 8 : 6)*scale
  const innerH = h - (wide ? 6 : 8)*scale
  const horizontalDim = dir === 0 ? y+h+26 : y-25
  const verticalDim = dir === 3 ? x+w+27 : x-26
  const roadX = wide ? (dir === 2 ? x+w+10 : x-48) : x-35
  const roadY = wide ? y-35 : (dir === 0 ? y-48 : y+h+10)
  const length = (wide ? h : w) + 70
  return <svg className="plot-drawing" viewBox="0 0 600 354" role="img" aria-label={`${number(width)} × ${number(depth)} ft, ${directions[dir][lang]}`}>
    <defs>
      <pattern id="hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><path stroke="#6ca9ff" strokeWidth="1.7" opacity=".36" d="M0 0v8" /></pattern>
      <circle id="node" r="3" fill="#fff" />
    </defs>
    <g transform="translate(539 55)" stroke="#d7e0eb" strokeWidth="1.2" fill="none"><circle r="20" strokeDasharray="2 4"/><path d="M0-16 8 12 0 8-8 12Z"/><path d="M0-16V8l-8 4Z" fill="white"/><text y="-27" fill="white" stroke="none" textAnchor="middle" fontSize="14">N</text></g>
    <g transform={`translate(${roadX + (wide ? 38 : 0)},${roadY}) rotate(${wide ? 90 : 0})`}>
      <rect width={length} height="38" fill="#344254" fillOpacity=".83" />
      <path d={`M0 0H${length} M0 38H${length}`} stroke="#8e9aad" strokeWidth="1"/>
      <path d={`M0 19H${length}`} stroke="#a2adbf" strokeDasharray="12 8" />
      <rect x={length/2-34} y="6" width="68" height="25" fill="#344254"/>
      <text x={length/2} y="24" textAnchor="middle" fill="#f7faff" fontSize="14" letterSpacing="2">{t('ROAD','सड़क')}</text>
    </g>
    <rect x={x} y={y} width={w} height={h} fill="#2563eb" fillOpacity=".08" stroke="#e3ebf9" strokeWidth="1.6"/>
    <rect x={x+(dir === 3 ? 5 : 3)*scale} y={y+(dir === 0 ? 5 : 3)*scale} width={innerW} height={innerH} fill="url(#hatch)" stroke="#71a9ff" strokeWidth="1.8" strokeDasharray="6 4" />
    <path d={`M${x} ${horizontalDim+10}v-20 M${x+w} ${horizontalDim+10}v-20 M${x-6} ${horizontalDim}h${w+12} M${verticalDim+10} ${y}h-20 M${verticalDim+10} ${y+h}h-20 M${verticalDim} ${y-6}v${h+12}`} stroke="#84b4ff" fill="none" strokeWidth="1.2" />
    <g fill="#a2c6ff" fontSize="15" textAnchor="middle"><text x={x+w/2} y={horizontalDim+(dir === 0 ? 21 : -8)}>{number(plotW)} ft</text><text transform={`translate(${verticalDim-9},${y+h/2}) rotate(-90)`}>{number(plotH)} ft</text></g>
    <use href="#node" x={x} y={y}/><use href="#node" x={x+w} y={y}/><use href="#node" x={x} y={y+h}/><use href="#node" x={x+w} y={y+h}/>
  </svg>
}

export function Workspace() {
  const { lang, t, open } = useSite()
  const [tab, setTab] = useState(0)
  const [front, setFront] = useState('30')
  const [depth, setDepth] = useState('50')
  const [direction, setDirection] = useState(0)
  const [area, setArea] = useState('1500')
  const [floors, setFloors] = useState(0)
  const [tier, setTier] = useState(0)
  const [budget, setBudget] = useState('3000000')
  const [down, setDown] = useState('600000')
  const [tenure, setTenure] = useState(20)
  const [interest, setInterest] = useState('8.5')
  const [customArea, setCustomArea] = useState(false)
  const [customLoan, setCustomLoan] = useState(false)
  const plotOK = +front >= 10 && +front <= 1000 && +depth >= 10 && +depth <= 1000
  const size = +front * +depth
  const usable = (+front-6)*(+depth-8)
  const costOK = +area >= 100 && +area <= 1000000
  const linked = plotOK && Math.abs(+area-size) < .005
  const builtUp = Math.round((linked ? usable : +area*.7) * (floors+1) * 100) / 100
  const low = builtUp*rates[tier][0], high = builtUp*rates[tier][1]
  const loanOK = +budget >= 10000 && +budget <= 1e9 && down !== '' && +down >= 0 && +down <= +budget && interest !== '' && +interest >= 0 && +interest <= 30
  const loan = +budget - +down, months = tenure * 12, rate = +interest / 1200
  const emi = rate ? (loan*rate) / -Math.expm1(-months * Math.log1p(rate)) : loan / months
  const total = emi*months
  const switchTab = (i: number, useEstimate = false) => {
    if (i === 1 && plotOK && tab === 0 && (!customArea || useEstimate)) {
      setArea(String(+size.toFixed(2)))
      setCustomArea(false)
    }
    if (i === 2 && tab === 1 && costOK && (!customLoan || useEstimate)) {
      const mid = Math.round((low+high)/2)
      setBudget(String(mid))
      setDown(String(Math.round(mid*.2)))
      setCustomLoan(false)
    }
    setTab(i)
  }
  const advance = (i: number) => {
    switchTab(i, true)
    if (window.innerWidth <= 780) document.getElementById('tools')?.scrollIntoView()
  }
  const errors = [t('Enter frontage and depth between 10 and 1,000 ft.','चौड़ाई और गहराई 10 से 1,000 फीट के बीच रखें।'), t('Enter an area from 100 to 10,00,000 sq ft.','क्षेत्रफल 100 से 10,00,000 वर्ग फुट तक रखें।'), +down > +budget ? t('Down payment cannot exceed the budget.','डाउन पेमेंट बजट से अधिक नहीं हो सकता।') : t('Enter a budget of ₹10,000–₹1,00,00,00,000, a valid down payment and a rate from 0 to 30%.','₹10,000–₹1,00,00,00,000 का बजट, वैध डाउन पेमेंट और 0 से 30% ब्याज दर भरें।')]
  const ok = [plotOK,costOK,loanOK][tab]
  return <section id="plot-lab" className="section lab-section paper-grid">
    <div className="wrap">
      <SectionTitle label={t('Engineering tools','इंजीनियरिंग टूल्स')} title={t('Plan your build','अपने घर की योजना बनाएँ')} text={t('Check your plot, compare construction costs and work out a monthly home loan payment.', 'प्लॉट जाँचें, निर्माण लागत की तुलना करें और होम लोन की मासिक किस्त जानें।')}/>
      <div className="lab-workspace" id="tools" data-reveal>
        <div role="tablist" aria-label={t('Planning tools','प्लानिंग टूल्स')} className="lab-tabs">
          {tabs.map(({label,short,icon: Icon},i) => <button key={label[0]} id={`tab-${i}`} aria-label={label[lang]} aria-selected={i === tab} aria-controls="workspace-panel" role="tab" onClick={() => switchTab(i)} tabIndex={i === tab ? 0 : -1} onKeyDown={e => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              const next = (i + (e.key === 'ArrowRight' ? 1 : 2)) % 3
              switchTab(next); document.getElementById(`tab-${next}`)?.focus()
            }
          }}><Icon size={20} strokeWidth={1.7} /><span>{label[lang]}</span><b>{short[lang]}</b></button>)}
        </div>
        <div className="lab-body" role="tabpanel" id="workspace-panel" aria-labelledby={`tab-${tab}`}>
          <div className="lab-controls" key={`inputs-${tab}`}>
            {tab === 0 && <>
              <h3>{t('Plot dimensions', 'प्लॉट का माप')}</h3>
              <div className="lab-pair"><Field label={t('Plot frontage','प्लॉट की चौड़ाई')} min={10} max={1000} value={front} unit="ft" change={setFront}/><Field label={t('Plot depth','प्लॉट की गहराई')} min={10} max={1000} value={depth} unit="ft" change={setDepth}/></div>
              <Switch label={t('Road-facing direction','सड़क की दिशा')} options={directions.map(d => d[lang])} value={direction} onChange={setDirection}/>
              <p className="lab-note"><Info size={15}/>{t('Sample setbacks: 5 ft at the front, 3 ft at the sides and rear. Local building rules may vary.','उदाहरण सेटबैक: सामने 5 फीट, दोनों तरफ़ और पीछे 3 फीट। स्थानीय नियम अलग हो सकते हैं।')}</p>
              <button className="btn primary" disabled={!plotOK} onClick={() => advance(1)}>{t('Estimate Construction Cost','निर्माण लागत जानें')} <ArrowRight size={18}/></button>
            </>}
            {tab === 1 && <>
              <Field label={t('Plot area','प्लॉट का क्षेत्रफल')} min={100} max={1000000} value={area} unit="sq ft" change={value => { setArea(value); setCustomArea(true) }}/>
              <Switch label={t('Number of floors','मंज़िलों की संख्या')} options={levels} value={floors} onChange={setFloors}/>
              <Switch label={t('Finish tier','फ़िनिश का स्तर')} options={tiers.map(v => v[lang])} value={tier} onChange={setTier}/>
              <p className="lab-note"><Info size={15}/>{linked ? t('Using the setback footprint from your Plot Lab layout on each floor.','हर मंज़िल के लिए प्लॉट लैब के सेटबैक के बाद का क्षेत्रफल लिया है।') : t('Assumes 70% ground coverage per floor. Use the Plot Lab to include sample setbacks.','हर मंज़िल पर 70% कवरेज माना गया है। सेटबैक के लिए प्लॉट लैब देखें।')}</p>
              <button className="btn primary" disabled={!costOK} onClick={() => open({
                kind:'boq', group:3, area:+area, floors,
                details: `${linked ? `${front} × ${depth} ft, ${directions[direction][0]}-facing • ` : ''}${tiers[tier][0]} • ${number(builtUp)} sq ft • ${money(low)} – ${money(high)}`,
              })}>{t('Request Detailed Item-wise BOQ','विस्तृत मदवार BOQ माँगें')}<ArrowUpRight size={17}/></button>
            </>}
            {tab === 2 && <>
              <Field label={t('Estimated construction budget','अनुमानित निर्माण बजट')} value={budget} min={10000} unit="₹" prefix change={value => { setBudget(value); setCustomLoan(true) }}/>
              <Field label={t('Down payment','डाउन पेमेंट')} value={down} unit="₹" prefix max={+budget} change={value => { setDown(value); setCustomLoan(true) }}/>
              <Field label={t('Annual interest rate','वार्षिक ब्याज दर')} value={interest} unit="%" max={30} change={setInterest}/>
              <label className="tenure"><span>{t('Loan tenure','ऋण की अवधि')}<b>{tenure} {t('years','वर्ष')}</b></span><input aria-label={t('Loan tenure','ऋण की अवधि')} type="range" min="1" max="30" step="1" value={tenure} onChange={e => setTenure(+e.target.value)} /></label>
            </>}
          </div>
          <div key={`display-${tab}`} className="lab-preview" aria-live="polite">
            {!ok ? <p role="alert" className="lab-error"><Info />{errors[tab]}</p> : tab === 0 ? <>
              <div className="drawing-caption"><span/>{t('Live layout','लाइव लेआउट')}</div>
              <SiteDiagram width={+front} depth={+depth} dir={direction}/>
              <div className="plot-metrics">
                <Metric label={t('Plot area','प्लॉट क्षेत्रफल')}>{number(size)} <em>sq ft</em></Metric>
                <Metric label={t('Metric area','मीटर में क्षेत्रफल')}>{number(size*.09290304)} <em>m²</em></Metric>
                <Metric label={t('Inside setbacks','सेटबैक के अंदर')}>{number(usable)} <em>sq ft</em></Metric>
              </div>
            </> : tab === 1 ? <div className="financial-output">
              <small>{t('Estimated construction budget','अनुमानित निर्माण बजट')}</small>
              <p className="budget-range">{money(low)} <span>–</span> {money(high)}</p>
              <div className="money-metrics">
                <Metric label={t('Total built-up area','कुल निर्मित क्षेत्र')}>{number(builtUp)} <em>sq ft</em></Metric>
                <Metric label={t('Rate per sq ft','दर प्रति वर्ग फुट')}>{money(rates[tier][0])}–{money(rates[tier][1])}</Metric>
              </div>
              <p>{t('Indicative only. Excludes land, taxes and approval fees. Final costs depend on site conditions and specifications.', 'सिर्फ़ अनुमान। भूमि, कर और अनुमति शुल्क शामिल नहीं हैं। अंतिम लागत साइट की स्थिति और सामग्री पर निर्भर है।')}</p>
              <button className="text-link" onClick={() => advance(2)}>{t('Calculate my EMI','मेरी EMI जानें')}<ArrowRight size={16}/></button>
            </div> : <div className="financial-output">
              <div className="emi-top"><div><small>{t('Estimated monthly EMI','अनुमानित मासिक EMI')}</small><p className="budget-range">{money(emi)}</p></div>
                <div className="emi-ring" aria-hidden="true" style={{background: `conic-gradient(#76aafa ${total ? 100*loan/total : 0}%, #df7e54 0)`}}><div>{total ? Math.round(100*loan/total) : 0}%</div></div>
              </div>
              <div className="money-metrics emi-metrics">
                <Metric label={t('Loan principal','मूल ऋण')}>{money(loan)}</Metric>
                <Metric label={t('Total interest','कुल ब्याज')}>{money(Math.max(0,total-loan))}</Metric>
              </div>
              <p>{t('Need bank-approved property valuation & home loan estimate documents?', 'बैंक-स्वीकृत संपत्ति मूल्यांकन और होम लोन के अनुमान दस्तावेज़ चाहिए?')}</p>
              <button className="text-link" onClick={() => open({kind:'consultation', group:3, details:`Budget ${money(+budget)} • Loan ${money(loan)} • ${tenure} yr`})}>{t('Book an engineer consultation.', 'इंजीनियर से परामर्श बुक करें।')}<ArrowUpRight size={16}/></button>
            </div>}
          </div>
        </div>
      </div>
    </div>
  </section>
}
