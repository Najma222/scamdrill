// The caller's voice, from Sarvam. It only speaks our own script lines, or lines our own server just wrote and signed.
import raw from '../src/data/calls.json' with { type: 'json' }
import parts from '../src/data/parts.json' with { type: 'json' }
import {resolveCalls,spoken} from '../src/lib/call.js'
import {signed,tooMany} from './_guard.js'
import {refuse} from './_limit.js'
const calls=resolveCalls(raw,parts)
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end()
  if(tooMany(req,'say',60)) return res.status(429).end()
  const {lang,callId,turn,line,text,sig,pass}=req.body||{}
  if(!['en','hi','kn'].includes(lang)) return res.status(400).end()
  const call=calls.find(c=>c.id===callId), said=call && Object.hasOwn(call.turns,turn) && call.turns[turn].lines[line]
  const words=said ? spoken(said,lang,call) : typeof text==='string' && text.length<=320 && signed(text,lang,sig) ? spoken({[lang]:text},lang,{nobody:{}}) : ''
  if(!words) return res.status(400).end()
  if(!process.env.SARVAM_API_KEY){ console.error('Caller voice, SARVAM_API_KEY is not set'); return res.status(502).end() }
  const no=await refuse(pass,'say',words.length)
  if(no) return res.status(no).end()
  try{
    const r=await fetch('https://api.sarvam.ai/text-to-speech',{method:'POST',headers:{'Content-Type':'application/json','api-subscription-key':process.env.SARVAM_API_KEY},
      body:JSON.stringify({text:words,language_code:lang+'-IN',model:'bulbul:v3',speaker:process.env.SARVAM_SPEAKER||'shubh',output_audio_codec:'mp3'}),signal:AbortSignal.timeout(5800)})
    if(!r.ok) throw new Error(`status ${r.status}`)
    res.status(200).json({audio:(await r.json()).audios[0]})
  }catch(e){ console.error(`Caller voice: ${e.message}`); res.status(502).end() }
}
