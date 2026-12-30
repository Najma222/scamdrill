// npm run voices           lists missing files and the character count. Nothing is sent.
// npm run voices -- --yes  makes the missing files with Sarvam.
import fs from 'node:fs'
import {audioFile,resolveCalls,spoken} from '../src/lib/call.js'
const read=f=>JSON.parse(fs.readFileSync(f,'utf8')), langs=['en','hi','kn'], jobs=[]
for(const c of resolveCalls(read('src/data/calls.json'),read('src/data/parts.json'))) for(const [id,t] of Object.entries(c.turns)) for(const [i,l] of t.lines.entries()) for(const lang of langs)
  jobs.push({file:audioFile(c,id,i,lang),lang,text:spoken(l,lang,c)})
const todo=[...new Map(jobs.map(j=>[j.file,j])).values()].filter(j=>!fs.existsSync('public/audio/'+j.file)) // shared lines are made once
for(const lang of langs){ const t=todo.filter(j=>j.lang===lang); console.log(`${lang}: ${t.length} files, ${t.reduce((n,j)=>n+j.text.length,0)} characters`) }
console.log(`Total: ${todo.length} new files, ${todo.reduce((n,j)=>n+j.text.length,0)} characters`)
if(!process.argv.includes('--yes')) console.log('Nothing was sent. To make them: npm run voices -- --yes')
else{
  const key=process.env.SARVAM_API_KEY
  if(!key) throw new Error('Add SARVAM_API_KEY to .env')
  for(const {file,lang,text} of todo){
    const r=await fetch('https://api.sarvam.ai/text-to-speech',{method:'POST',
      headers:{'Content-Type':'application/json','api-subscription-key':key},
      body:JSON.stringify({text,language_code:`${lang}-IN`,model:'bulbul:v3',
        speaker:process.env.SARVAM_SPEAKER||'shubh',output_audio_codec:'mp3'})})
    if(!r.ok) throw new Error(`${r.status} ${await r.text()}`)
    fs.writeFileSync('public/audio/'+file,Buffer.from((await r.json()).audios[0],'base64'))
    console.log('saved',file)
  }
}
