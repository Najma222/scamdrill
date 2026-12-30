// The language choice is the only thing ScamDrill keeps on the device.
const KEY='scamdrill-lang'
export const loadLang = () => { try{ const l=localStorage.getItem(KEY); return ['en','hi','kn'].includes(l)?l:null }catch{ return null } }
export const saveLang = l => { try{ localStorage.setItem(KEY,l) }catch{ /* storage blocked: still works for this visit */ } }
