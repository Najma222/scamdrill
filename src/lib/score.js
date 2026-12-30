export const score = picks => {
  if(!picks.length) return 0
  const last=picks[picks.length-1], average=Math.round(picks.reduce((a,p)=>a+p.points,0)/(picks.length*2)*100)
  if(picks.some(p=>p.trap)) return Math.min(average,40)
  // Hanging up or declining is a full success if nothing risky happened before it.
  if((last.type==='hangup' || last.type==='decline') && picks.every(p=>p.points>0)) return 100
  return average
}
