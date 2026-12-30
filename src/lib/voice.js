// Plays a saved MP3, or the device's own voice when there is no recording.
// onDone runs once: with nothing when speech ends or stops, or with 'blocked' or 'novoice' when nothing could be heard.
/* global __RECORDINGS__ */
const files=new Set(__RECORDINGS__) // file names, listed when the site is built, so no time is lost asking for missing ones
export const recorded=file=>files.has(file)
const synth=window.speechSynthesis
let current=null, player=null
synth?.getVoices() // phones load this list late, so ask early
const element=()=>player??=new Audio()

export function stop(){ current?.end(); synth?.cancel() }
export const pause=()=>current?.hold()
export const resume=()=>current?.go()

// Phones only allow sound that starts from a tap. Call this inside one: the same player may then speak later.
const SILENCE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='
export function unlock(){
  const a=element(); a.src=SILENCE; a.play()?.catch(()=>{})
  if(synth){ const u=new SpeechSynthesisUtterance(' '); u.volume=0; synth.speak(u) }
}
// The best device voice, null when the device has none for this language, or undefined when it does not say.
function deviceVoice(lang){
  const all=synth.getVoices(), code=v=>v.lang.replace('_','-').toLowerCase()
  if(!all.length) return undefined
  return all.find(v=>code(v)===lang+'-in') || all.find(v=>code(v).split('-')[0]===lang) || null
}

// `ready` is a voice already fetched for this line. It is used before any recording.
export function speak(text,lang,file,onDone,ready){
  stop()
  const a=element()
  let timer, utter=null, over=false, held=false, useDevice=!ready && !recorded(file)
  const device=()=>{ useDevice=true; if(over || held) return
    const voice=synth ? deviceVoice(lang) : null
    if(voice===null) return me.end('novoice')
    const u=utter=new SpeechSynthesisUtterance(text), mine=f=>e=>{ if(utter===u) f(e) }
    u.lang=lang+'-IN'; if(voice) u.voice=voice
    clearTimeout(timer); timer=setTimeout(()=>me.end('blocked'),4000) // never started: do not fail silently
    u.onstart=mine(()=>{ clearTimeout(timer); timer=setTimeout(()=>me.end(),4000+text.length*120) }) // some devices never report the end
    u.onend=mine(()=>me.end())
    u.onerror=mine(e=>me.end(/voice|language/.test(e.error) ? 'novoice' : 'blocked'))
    synth.speak(u) }
  const play=()=>{ clearTimeout(timer); timer=setTimeout(()=>{ a.pause(); device() },6000) // slow network
    a.play().then(()=>{ if(!over && !useDevice) clearTimeout(timer) },e=>{ if(over || useDevice || e.name==='AbortError') return
      e.name==='NotAllowedError' ? me.end('blocked') : device() }) }
  const me=current={
    end(why){ if(over) return; over=true; clearTimeout(timer); a.pause(); a.onended=null; if(utter){ utter=null; if(why) synth.cancel() } if(current===me) current=null; onDone?.(why) },
    // Phones cannot reliably pause their own voice, so that one starts the line again.
    hold(){ held=true; clearTimeout(timer); a.pause(); if(utter){ utter=null; synth.cancel() } },
    go(){ if(!held) return; held=false; useDevice ? device() : play() }}
  if(useDevice) return device()
  a.src=ready||'/audio/'+file; a.onended=()=>me.end()
  play()
}
