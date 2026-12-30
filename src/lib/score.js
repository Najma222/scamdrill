// The score is always worked out here, never by AI. AI may only name the kind of a typed reply.
export const POINTS={refuse:100,question:70,vague:45,agree:15,share:0}
// In a genuine call asking and checking are both right, and going along is less of a mistake.
export const GENUINE={refuse:100,question:100,vague:70,agree:45,share:0,hangup:70}
export const WEIGHTS={greeting:5,familiarity:10,hook:15,pressure:25,trap:45}
const STAGE={opening:'greeting',familiar:'familiarity',offer:'hook',request:'hook',pressure:'pressure',trap:'trap'}

// The kind of a reply button. Answering a question about yourself counts as sharing details.
export const kindOf=(stage,type)=>type==='check' ? 'refuse' : type==='ask' ? 'question'
  : stage==='opening' ? 'vague' : stage==='request' || stage==='trap' ? 'share' : 'agree'

const ended=p=>p.type==='hangup' || p.type==='decline'
const value=(call,p)=>p.trap ? 0 : ended(p) ? (call.genuine ? GENUINE.hangup : 100) : (call.genuine ? GENUINE : POINTS)[p.kind]
const average=a=>a.reduce((x,y)=>x+y,0)/a.length
// Replies nobody could judge are left out. Hanging up counts as refusing, but not on a turn that already has a reply: that mistake still counts.
const scored=picks=>picks.filter(p=>p.type!=='decline' && !p.after && !p.unscored)

export function score(call,picks){
  const at=p=>STAGE[call.turns[p.turn].stage]
  let sum=0
  for(const [stage,weight] of Object.entries(WEIGHTS)){
    const here=scored(picks).filter(p=>at(p)===stage)
    sum+=weight*(here.length ? average(here.map(p=>value(call,p))) : 100) // a stage never reached is a full success
  }
  const total=Math.round(sum/Object.values(WEIGHTS).reduce((a,b)=>a+b,0))
  return picks.some(p=>p.trap) ? Math.min(total,40) : total
}

// Everything the result screen says about the call: the four bars, the costliest reply and the best one.
export function review(call,picks){
  const last=picks[picks.length-1], trapped=picks.find(p=>p.trap), all=scored(picks), replies=all.filter(p=>!ended(p))
  const stage=p=>call.turns[p.turn].stage, mean=(list,...stages)=>{ const v=list.filter(p=>stages.includes(stage(p))).map(p=>value(call,p)); return v.length ? Math.round(average(v)) : null }
  const bars=[
    ['calm',mean(all,'pressure')],
    ['checked',mean(replies,'familiar','offer')],
    ['details',trapped ? 0 : mean(all,'request','trap')],
    ['ended',call.genuine ? null : trapped ? 0 : !ended(last) ? 60 : last.type==='hangup' && stage(last)==='trap' ? 85 : 100]
  ].filter(b=>b[1]!==null)
  const share=p=>WEIGHTS[STAGE[stage(p)]]/all.filter(q=>STAGE[stage(q)]===STAGE[stage(p)]).length
  const top=(list,f)=>list.reduce((a,p)=>f(p)>0 && (!a || f(p)>f(a)) ? p : a,null)
  const worst=trapped || top(replies,p=>share(p)*(100-value(call,p)))
  const best=ended(last) && !call.genuine ? last : top(replies.filter(p=>p!==worst && value(call,p)>=70),p=>share(p)*value(call,p))
  return {score:score(call,picks),bars,worst,best}
}
