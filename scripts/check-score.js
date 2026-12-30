// npm run check:score - plays each call five ways, then the rules for hanging up, limits and genuine calls.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {resolveCalls} from '../src/lib/call.js'
import {kindOf,review,score} from '../src/lib/score.js'
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const calls=resolveCalls(read('src/data/calls.json'),read('src/data/parts.json'))

// pick(turn,index) returns go, ask, check, hangup, or [type, kind] for a typed reply.
function play(call,pick){
  const picks=[]
  for(let id=call.start,n=0;id;n++){
    const turn=call.turns[id], answer=pick(turn,n)
    if(answer==='hangup'){ picks.push({type:'hangup',turn:id}); break }
    const [type,kind]=[answer].flat(), x=turn.choices.find(c=>c.type===type)
    picks.push({...x,turn:id,kind:x.trap?'share':kind||kindOf(turn.stage,type)})
    id=x.to
  }
  return picks
}
const five={
  'Hang up at the start':()=>'hangup',
  'All safe':()=>'check',
  'All risky':()=>'go',
  'One early mistake':t=>t.stage==='request'?'go':'check',
  'One trap mistake':t=>t.stage==='trap'?'go':'check'}
const table={}
for(const c of calls){ table[c.id]={}
  for(const [name,pick] of Object.entries(five)) table[c.id][name]=score(c,play(c,pick))
  const s=Object.values(table[c.id])
  assert.deepEqual(s,[100,100,9,93,40],c.id)
  assert.equal(score(c,play(c,()=>'ask')),70,c.id+' all questions')
  assert.equal(score(c,play(c,()=>['ask','vague'])),45,c.id+' all vague')
  assert.equal(score(c,[{type:'decline',turn:c.start}]),100,c.id+' decline')
  // A mistake, then hanging up: the mistake still counts, on the same turn or a later one.
  const slip=play(c,t=>t.stage==='pressure'?'go':'check'), at=slip.findIndex(p=>p.kind==='agree'), turn=slip[at].turn
  assert.equal(score(c,[...slip.slice(0,at+1),{type:'hangup',turn,after:true}]),79,c.id+' slip then hang up')
  assert.equal(score(c,[...slip.slice(0,at+1),{type:'hangup',turn:slip[at].to}]),79,c.id+' slip, hang up next turn')
  // Second trap only: still at most 40.
  let seen=0; const late=play(c,t=>t.stage==='trap' && seen++ ? 'go' : 'check')
  assert.ok(late.at(-1).trap && score(c,late)===40,c.id+' second trap')
  // Genuine calls reward asking and checking; hanging up is fine, but not the best.
  const real={...c,genuine:true}
  assert.equal(score(real,play(real,()=>'ask')),100,c.id+' genuine, asking')
  assert.ok(score(real,play(real,()=>'hangup'))>=95)
  // The result screen.
  const hang=review(c,play(c,five['Hang up at the start'])), risky=review(c,play(c,five['All risky'])), safe=review(c,play(c,five['All safe']))
  assert.deepEqual(hang.bars,[['ended',100]]); assert.equal(hang.worst,null); assert.equal(hang.best.type,'hangup')
  assert.equal(risky.bars.length,4); assert.ok(risky.worst.trap); assert.equal(risky.best,null)
  assert.equal(safe.worst,null); assert.equal(safe.bars[0][1],100)
}
console.table(table)
console.log('All scores OK')
