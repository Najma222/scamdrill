// Run once: npm run voices
import fs from 'node:fs'
const drills=JSON.parse(fs.readFileSync('src/data/scenarios.json'))
const key=process.env.SARVAM_API_KEY
if(!key) throw new Error('Add SARVAM_API_KEY to .env')
for(const d of drills) for(const [i,s] of d.steps.entries()) for(const lang of ['en','hi','kn']){
  const file=`public/audio/${d.id}-${i}-${lang}.mp3`
  if(fs.existsSync(file)) continue
  const r=await fetch('https://api.sarvam.ai/text-to-speech',{method:'POST',
    headers:{'Content-Type':'application/json','api-subscription-key':key},
    body:JSON.stringify({text:s.scammer[lang],language_code:`${lang}-IN`,model:'bulbul:v3',
      speaker:process.env.SARVAM_SPEAKER||'shubh',output_audio_codec:'mp3'})})
  if(!r.ok) throw new Error(`${r.status} ${await r.text()}`)
  fs.writeFileSync(file,Buffer.from((await r.json()).audios[0],'base64'))
  console.log('saved',file)
}
