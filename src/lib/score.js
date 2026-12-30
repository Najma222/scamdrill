export const score = picks => picks.length ? Math.round(picks.reduce((a,p)=>a+p.points,0)/(picks.length*2)*100) : 0
