import { useSite } from '../site'

export function Brand() {
  const { t } = useSite()
  return <a href="#home" className="brand inline-flex items-center" title={t('CSInfra Build home', 'सीएसइन्फ्रा बिल्ड होम')}>
    <svg className="brand-icon" viewBox="0 0 52 48" fill="currentColor" aria-hidden="true">
      <path d="M1 46 22.5 3H30L8.4 46H1Zm12.7 0 14.9-29.7L44 46h-7.8l-7.5-15.1L21.2 46h-7.5ZM33.3 7.1 52 46h-4.1L31.1 11.6l2.2-4.5Z" />
    </svg>
    <span className="brand-text"><b>CSINFRA</b> <small>BUILD</small></span>
    <span className="sr-only">{t('Home', 'होम')}</span>
  </a>
}
export function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.67.15s-.76.96-.93 1.15c-.17.2-.34.22-.64.07-.29-.15-1.24-.46-2.36-1.45a8.92 8.92 0 0 1-1.63-2.03c-.17-.3-.02-.46.13-.6l.44-.52c.15-.17.2-.3.29-.49.1-.2.05-.37-.02-.52-.07-.14-.66-1.6-.9-2.19-.24-.57-.49-.5-.67-.51l-.56-.01c-.2 0-.52.07-.79.37-.27.29-1.03 1-1.03 2.46 0 1.45 1.05 2.85 1.21 3.05.14.2 2.08 3.18 5.04 4.46.7.3 1.25.48 1.68.62.71.22 1.36.19 1.87.11.58-.09 1.74-.71 1.98-1.4.25-.69.25-1.28.18-1.41-.08-.12-.28-.19-.57-.34M12.05 21.9h-.01a9.8 9.8 0 0 1-5.02-1.38l-.36-.21-3.73.98 1-3.64-.23-.37a9.78 9.78 0 0 1-1.51-5.24c0-5.42 4.42-9.84 9.86-9.84a9.85 9.85 0 0 1 0 19.7M20.43 3.66A11.76 11.76 0 0 0 12.05.2 11.85 11.85 0 0 0 .2 12.04c0 2.08.54 4.12 1.58 5.92L.1 24l6.17-1.61a11.82 11.82 0 0 0 5.77 1.47h.01A11.84 11.84 0 0 0 20.43 3.66" /></svg>
}

const paths = [
  'M4 35V6h22v5h9v24H4ZM4 20h9m5 0h8V11M13 6v7m0 13v9m13-15h9M18 20v5a5 5 0 0 0 5-5M26 35v-8h9M2 2h26M1 6v29',
  'M4 35h32M7 35V17h25v18M7 25h25M13 35V17m13 18V17M3 17h33M15 13V3h4v10M5 9l10-6h4l17 6H5Zm24 0v4m-2 0h4M9 17l3-4h9l3 4',
  'M4 35h32M7 35v-5h9v5m8 0v-5h9v5M9 30V6h5v24m12 0V6h5v24M5 3h30v3H5zM14 12h12M14 15h12M3 24h34M3 27h34M10 19h3m14 0h3',
  'M6 36V4h19l7 7v8M25 4v8h7M11 13h7m-7 6h11m-11 6h7M6 36h12m3 0 1-6 12-12 4 4-12 12-5 2zm10-15 4 4M22 30l4 4',
  'M3 34h34M6 34V16l15-6 13 5v19M21 10v23M6 23l15-4 13 3M11 34V26l5-1v9M26 14V5L10 10v5m16 12h5m-5 3h5M9 18l9-3M4 13l18-7',
  'M9 7h20v9H9zM4 9h5v5H4zm25 0h6v5h-6M15 7V4h8v3M12 19h14M16 16v3m7-3v3m-7 0L6 36m14-17v17m3-17 10 17M10 29h19m-15-17h6',
  'M18 35H5V6h7m12 0h6v11M12 4h12v5H12zM10 21l8-7 7 6M12 20v7h7m-4 0v-5h4M35 28a8 8 0 1 1-16 0 8 8 0 0 1 16 0zm-12 0 3 3 6-6',
  'M4 13 20 4l16 9H4Zm3 3h26M8 16v13m5-13v13m6-13v6m6-6v3M5 29h13M3 34h17m17-5a8 8 0 1 1-16 0 8 8 0 0 1 16 0zm-11-4h6m-6 2h6m-6-2c4 0 4 4 0 4l4 4',
  'M7 24V13a4 4 0 0 1 4-4h13a4 4 0 0 1 4 4v11M7 19a3 3 0 0 0-4 3v8h29v-8a3 3 0 0 0-5-2l-2 6H10l-3-7Zm0 11v5m21-5v5M15 9v14m19-7V6m-3 10h6L35 6h-2m1 10v12m-1 4h4',
]
export function ServiceIcon({ id, size = 40 }: { id: number; size?: number }) {
  return <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 40 40" aria-hidden="true"><path d={paths[id]} /></svg>
}

export function SectionTitle({ label, title, text }: { label: string; title: string; text?: string }) {
  return <div className="section-heading" data-reveal>
    <div><p className="eyebrow">{label}</p><h2>{title}<i>.</i></h2></div>
    {text && <p className="section-intro">{text}</p>}
  </div>
}
