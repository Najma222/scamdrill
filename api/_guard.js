import {createHmac,timingSafeEqual} from 'node:crypto'

// A simple limit per visitor, kept in this server's memory only. It slows misuse; it is not a hard wall, because Vercel may run several servers.
const seen=new Map()
export function tooMany(req,name,max,minutes=10){
  const who=name+(req.headers['x-real-ip']||String(req.headers['x-forwarded-for']||'').split(',')[0]||'local'), now=Date.now()
  if(seen.size>5000) seen.clear()
  const times=(seen.get(who)||[]).filter(t=>now-t<minutes*60000)
  times.push(now); seen.set(who,times)
  return times.length>max
}
// Only lines written by our own server can be turned into speech, so nobody can spend the voice credit on other text.
export const sign=(text,lang)=>createHmac('sha256',process.env.SARVAM_API_KEY||process.env.GEMINI_API_KEY||'none').update(lang+'|'+text).digest('hex')
export const signed=(text,lang,sig)=>{ const good=Buffer.from(sign(text,lang)), got=Buffer.from(String(sig)); return good.length===got.length && timingSafeEqual(good,got) }
