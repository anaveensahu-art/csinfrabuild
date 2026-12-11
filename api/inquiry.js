import { randomUUID } from 'node:crypto'
import { put } from '@vercel/blob'

const kinds = ['visit', 'quote', 'consultation', 'boq', 'sample']
const text = (v, limit) => typeof v === 'string' ? v.trim().slice(0, limit) : ''

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).end()
  }
  if (req.headers['sec-fetch-site'] === 'cross-site' || !req.headers['content-type']?.includes('application/json')) return res.status(403).end()
  if (Number(req.headers['content-length']) > 8192) return res.status(413).end()
  const data = req.body || {}
  const name = text(data.name, 75)
  if (!kinds.includes(data.kind) || name.length < 2 || !/\p{L}/u.test(name) || typeof data.mobile !== 'string' || !/^[6-9]\d{9}$/.test(data.mobile)) return res.status(400).json({received:false})
  const lead = {
    reference:randomUUID(), createdAt:new Date().toISOString(), kind:data.kind,
    name, mobile:data.mobile, channel:data.channel === 'Call' ? 'Call' : 'WhatsApp', language:data.language === 'hi' ? 'hi' : 'en',
  }
  if (data.kind === 'sample') {
    if (!['20x40','25x50','30x40','30x50'].includes(data.plan)) return res.status(400).end()
    lead.plan = data.plan
  } else {
    if (text(data.location,120).length < 2 || !text(data.service,100) || !Number.isFinite(data.area) || !(data.area >= 1 && data.area <= 1000000) || !['G','G+1','G+2','G+3'].includes(data.floors)) return res.status(400).end()
    Object.assign(lead,{ location:text(data.location,120), service:text(data.service,100), area:Number(data.area), floors:data.floors, details:text(data.details,256) })
  }
  const destinations = []
  const payload = JSON.stringify(lead)
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    destinations.push(put(`inquiries/${lead.createdAt.slice(0,10)}/${lead.reference}.json`,payload,{access:'private',contentType:'application/json',addRandomSuffix:true}))
  }
  if (process.env.LEAD_WEBHOOK_URL?.startsWith('https://')) {
    destinations.push(fetch(process.env.LEAD_WEBHOOK_URL,{method:'POST',redirect:'error',body:payload,headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(5800)}).then(r => {
      if (!r.ok) throw new Error('Receiver unavailable')
    }))
  }
  const results = await Promise.allSettled(destinations)
  const received = results.some(r => r.status === 'fulfilled')
  return res.status(200).json({received, delivery:received ? 'recorded' : 'whatsapp'})
}
