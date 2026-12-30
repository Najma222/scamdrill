// Shared by the app and the voice script. No browser or Node APIs here.
const spaced = t => t.replace(/X{2,}(\d+)/g,(_,d)=>[...d].join(' '))

// On-screen text. The guest name is only ever added here, on the device.
export const caption = (text,lang,call,name) => text[lang].replaceAll('{name}',()=>name||call.nobody[lang])
// Spoken text. Never contains the guest name.
export const spoken = (text,lang,call) => spaced(text[lang].replaceAll('{name}',()=>call.nobody[lang]))
// A line may name a shared or older recording; otherwise its place in the call names the file.
export const audioFile = (call,turn,line,lang) => `${call.turns[turn].lines[line].audio||`${call.id}-${turn}-${line}`}-${lang}.mp3`

// Calls are built from shared parts. A turn with "use" takes that part's sign, choices and lines, then its own values win.
export const resolveCalls = (calls,parts) => calls.map(c=>({nobody:parts.nobody,...c,turns:Object.fromEntries(Object.entries(c.turns).map(([id,{use,to,...own}])=>{
  if(!use) return [id,own]
  const part=parts.turns[use]
  return [id,{...part,...own,choices:part.choices.map(x=>({...x,to:x.trap?null:to[x.type]}))}]
}))}))

const shuffle = a => { const b=[...a]; for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]] } return b }

// Pick one line and one button order per turn. Lines marked "tricky" are used only at that level.
export function makeRun(call,level,last){
  const run={}
  for(const [id,turn] of Object.entries(call.turns)){
    const all=turn.lines.map((l,i)=>i), tricky=all.filter(i=>turn.lines[i].level==='tricky')
    let pool=level==='tricky' && tricky.length ? tricky : all.filter(i=>!tricky.includes(i))
    if(pool.length>1 && last) pool=pool.filter(i=>i!==last[id].line)
    run[id]={line:pool[Math.floor(Math.random()*pool.length)],order:shuffle(turn.choices)}
  }
  return run
}

// The live AI call goes through these turns in order, one reply each. The app, not the AI, decides the stage.
const STEPS=['open','claim','problem','small','urgency','secrecy','trap1','trap2']
export const PLAN={ration:['open','record','offer','small','urgency','secrecy','otp','link'],police:STEPS,kyc:STEPS,upi:STEPS,power:STEPS,job:STEPS}

// Spoken numbers. Three or more in a row are treated as a code, a phone or an account number.
const NUMBERS=`zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand double triple oh
शून्य ज़ीरो जीरो एक दो तीन चार पाँच पांच छह छः छे सात आठ नौ दस बीस तीस चालीस पचास साठ सत्तर अस्सी नब्बे सौ हज़ार हजार डबल वन टू थ्री फोर फ़ोर फाइव फ़ाइव सिक्स सेवन एट नाइन
ಸೊನ್ನೆ ಶೂನ್ಯ ಒಂದು ಎರಡು ಮೂರು ನಾಲ್ಕು ಐದು ಆರು ಏಳು ಎಂಟು ಒಂಬತ್ತು ಒಂಭತ್ತು ಹತ್ತು ಇಪ್ಪತ್ತು ಮೂವತ್ತು ನಲವತ್ತು ಐವತ್ತು ಅರವತ್ತು ಎಪ್ಪತ್ತು ಎಂಬತ್ತು ತೊಂಬತ್ತು ನೂರು ಸಾವಿರ ಡಬಲ್ ಜೀರೋ ವನ್ ಟೂ ತ್ರೀ ಫೋರ್ ಫೈವ್ ಸಿಕ್ಸ್ ಸೆವೆನ್ ಏಯ್ಟ್ ನೈನ್
shunya ek do teen char chaar paanch panch chhe chah saat aath nau das sonne ondu eradu mooru muru nalku aidu aaru elu entu ombattu hattu`.split(/\s+/)
const SPOKEN=new RegExp(`(?<![\\p{L}\\p{M}])(?:(?:${NUMBERS.sort((a,b)=>b.length-a.length).join('|')}|\\p{Nd}+)(?![\\p{L}\\p{M}])[\\s,.-]*){3,}`,'giu')

// Remove the guest name and any number, in digits or words, before the user's words leave the device.
export function redact(text,name){
  let t=text.replace(/\p{Nd}(?:[\s,.-]?\p{Nd}){3,}/gu,'[number]').replace(SPOKEN,'[number] ').trim()
  for(const w of name.split(/\s+/).filter(Boolean)){
    const safe=w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
    t=t.replace(new RegExp(`(?<![\\p{L}\\p{M}])${safe}${[...w].length<3?'(?![\\p{L}\\p{M}])':''}`,'giu'),'[name]')
  }
  return t
}
