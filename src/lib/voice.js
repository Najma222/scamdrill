// Plays a saved MP3, or the device's own voice when there is no file. onDone runs once, when speech ends or stops.
let player=null, finish=null
export function stop(){ player?.pause(); player=null; window.speechSynthesis?.cancel(); finish?.() }
export function speak(text,lang,file,onDone){
  stop()
  let timer, over=false
  const end=()=>{ if(over) return; over=true; clearTimeout(timer); if(finish===end) finish=null; onDone?.() }
  finish=end
  const device=()=>{ if(over) return; if(!window.speechSynthesis) return end()
    const u=new SpeechSynthesisUtterance(text); u.lang=lang+'-IN'; u.onend=u.onerror=end; speechSynthesis.speak(u)
    timer=setTimeout(end,4000+text.length*120) } // some devices never report the end
  const a=player=new Audio(file); a.onended=end
  a.play().catch(e=>{ if(e.name!=='AbortError') device() })
}
