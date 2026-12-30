// Turns one short recording into text with Sarvam. The recording is passed on, never saved or logged.
import {tooMany} from './_guard.js'
import {refuse} from './_limit.js'
const MAX=16000*2*21+44 // 21 seconds of 16 kHz speech
// Only what the app records: 16 kHz, 16-bit, one channel. So the size always tells the true length.
const plain=w=>w.readUInt16LE(20)===1 && w.readUInt16LE(22)===1 && w.readUInt32LE(24)===16000 && w.readUInt32LE(28)===32000 && w.readUInt16LE(34)===16
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end()
  if(tooMany(req,'listen',40)) return res.status(429).end()
  const {audio,lang,pass}=req.body||{}
  if(typeof audio!=='string' || !['en','hi','kn'].includes(lang) || audio.length>MAX*1.4) return res.status(400).end()
  const wav=Buffer.from(audio,'base64')
  if(wav.length<8000 || wav.length>MAX || wav.toString('latin1',0,4)!=='RIFF' || !plain(wav)) return res.status(400).end()
  if(!process.env.SARVAM_API_KEY){ console.error('Listening, SARVAM_API_KEY is not set'); return res.status(502).end() }
  const no=await refuse(pass,'listen',wav.length/32000)
  if(no) return res.status(no).end()
  const form=new FormData()
  form.set('file',new Blob([wav],{type:'audio/wav'}),'reply.wav')
  form.set('model','saaras:v4'); form.set('mode','codemix'); form.set('language_code',lang+'-IN')
  try{
    const r=await fetch('https://api.sarvam.ai/speech-to-text',{method:'POST',headers:{'api-subscription-key':process.env.SARVAM_API_KEY},body:form,signal:AbortSignal.timeout(5800)})
    if(!r.ok) throw new Error(`status ${r.status}`)
    res.status(200).json({text:String((await r.json()).transcript||'').trim().slice(0,300)})
  }catch(e){ console.error(`Listening: ${e.message}`); res.status(502).end() }
}
