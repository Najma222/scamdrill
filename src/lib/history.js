// The last score of each call, kept only on this device. No replies are stored.
const KEY='scamdrill-scores'
const read=()=>{ try{ const o=JSON.parse(localStorage.getItem(KEY)); return o && typeof o==='object' ? o : {} }catch{ return {} } }
export const lastScore=id=>{ const n=read()[id]; return Number.isInteger(n) && n>=0 && n<=100 ? n : null }
export const saveScore=(id,n)=>{ try{ localStorage.setItem(KEY,JSON.stringify({...read(),[id]:n})) }catch{ /* private mode: simply no comparison */ } }
