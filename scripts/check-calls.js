// npm run check:calls - every line in 3 languages, every path 6 to 8 turns, no real-looking numbers.
import fs from 'node:fs'
import {resolveCalls} from '../src/lib/call.js'
import {UI} from '../src/data/ui.js'
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const calls=resolveCalls(read('src/data/calls.json'),read('src/data/parts.json')), bad=[]
const tactics=Object.keys(UI.en.call.tactics), asks=['code','pin','link','app','payment']
for(const l of ['hi','kn']) for(const t of tactics) if(!UI[l].call.tactics[t]) bad.push(`tactic ${t}: missing ${l}`)
for(const c of calls){
  const walk=(o,p)=>{ if(!o || typeof o!=='object') return
    if('en' in o) for(const l of ['en','hi','kn']){ if(!o[l]?.trim()) bad.push(`${p}: missing ${l}`)
      else if(/(?<!X)\d{4,}/.test(o[l].replace(/\b1930\b/g,''))) bad.push(`${p}.${l}: number is not masked`)
      if(/https?:|www\./i.test(o[l]||'')) bad.push(`${p}.${l}: contains a link`) }
    for(const k in o) walk(o[k],`${p}.${k}`) }
  walk(c,c.id)
  if(!['easy','medium','tricky'].includes(c.level)) bad.push(`${c.id}: needs a level`)
  for(const l of ['en','hi','kn']){ // the quote on the Home card must come from the script
    const said=c.hook?.[l]?.toLowerCase().replace(/[.।!?]$/,'')
    if(!said || !Object.values(c.turns).some(t=>t.lines.some(x=>x[l].toLowerCase().includes(said)))) bad.push(`${c.id}: hook.${l} is not a line from this call`) }
  const lengths=[]
  const go=(id,n,seen)=>{ const t=c.turns[id]
    if(!t) return bad.push(`${c.id}: no turn "${id}"`)
    if(seen.includes(id)) return bad.push(`${c.id}: loop at "${id}"`)
    for(const x of t.choices) x.to===null ? lengths.push(n) : go(x.to,n+1,[...seen,id]) }
  go(c.start,1,[])
  for(const [id,t] of Object.entries(c.turns)){
    if(!tactics.includes(t.tactic)) bad.push(`${c.id}.${id}: unknown tactic`)
    if((t.stage==='trap')!==asks.includes(t.tactic)) bad.push(`${c.id}.${id}: a trap must be labelled with what it asks for`)
    if(t.choices.map(x=>x.type).sort().join()!=='ask,check,go') bad.push(`${c.id}.${id}: needs go, ask and check`)
    if(!t.lines.some(l=>!l.level)) bad.push(`${c.id}.${id}: needs a normal line`) }
  const lo=Math.min(...lengths), hi=Math.max(...lengths)
  if(lo<6 || hi>8) bad.push(`${c.id}: paths are ${lo} to ${hi} turns`)
  console.log(`${c.id}: ${lengths.length} paths, ${lo} to ${hi} turns`)
}
if(bad.length){ console.error(bad.join('\n')); process.exit(1) }
console.log('All calls OK')
