import {useEffect,useImperativeHandle,useRef,useState} from 'react'
import {flushSync} from 'react-dom'
import {review} from '../lib/score.js'
import {lastScore,saveScore} from '../lib/history.js'
import {PLAN,audioFile,caption,redact,spoken} from '../lib/call.js'
import {recorded,speak,stop,unlock} from '../lib/voice.js'
import {allow,canListen,listen,wake} from '../lib/mic.js'
import {focusField} from '../lib/viewport.js'
import Icon from './Icon.jsx'
import Result from './Result.jsx'
import {Timer} from './CallDrill.jsx'

const LIMIT=6000, KIND={refuse:'check',question:'ask',agree:'go'}, POINTS={refuse:2,question:1,vague:1,agree:0,share:0}
async function post(path,body,signal){
  const r=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal})
  if(!r.ok) throw new Error(`status ${r.status}`)
  return r.json()
}
const mix=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])

// A back-and-forth call. The app decides the stage, the score and the end; AI writes the caller's words.
// phase: setup -> ring -> talk -> end. In talk, turn is: thinking, speaking or yours.
export default function LiveCall({call,lang,u,name,onAnother,onScripted,control}){
  const c=u.call, v=u.live, plan=PLAN[call.id], guest=name.trim(), saveId=call.id+'-live'
  const [phase,setPhase]=useState('setup'), [level,setLevel]=useState(call.level), [turn,setTurn]=useState('thinking')
  const [step,setStep]=useState(0), [line,setLine]=useState(null), [picks,setPicks]=useState([]), [before,setBefore]=useState(null)
  const [mic,setMic]=useState(false), [hearing,setHearing]=useState(false), [voice,setVoice]=useState(0), [asking,setAsking]=useState(false), [blocked,setBlocked]=useState('')
  const [heard,setHeard]=useState(null), [note,setNote]=useState(''), [text,setText]=useState(''), [empty,setEmpty]=useState(false), [typing,setTyping]=useState(false)
  const [sound,setSound]=useState(true), [unheard,setUnheard]=useState(''), [since,setSince]=useState(0)
  // The call in progress. `run` changes whenever something newer replaces what is under way, so late answers are ignored.
  const g=useRef({run:0,step:0,lines:[],picks:[],misses:0,mic:false,sound:true}).current
  const input=useRef(null)
  const id=plan[step], stage=call.turns[id]

  const dropMic=()=>{ g.job?.cancel(); g.job=null; setHearing(false); setVoice(0) }
  const fresh=()=>{ g.abort?.abort(); g.abort=new AbortController(); g.run++; stop(); dropMic(); return g.run }
  const held=async()=>{ while(g.hold) await g.hold.promise }
  const timed=()=>{ const own=g.abort, t=new AbortController(), end=()=>t.abort(); own.signal.addEventListener('abort',end); const timer=setTimeout(end,LIMIT); return {signal:t.signal,done:()=>clearTimeout(timer)} }
  const request=async(path,body)=>{ const t=timed(); try{ return await post(path,body,t.signal) }catch{ return null }finally{ t.done() } }

  // A line from the script, with its usual replies. Used for the greeting, and whenever AI is slow or away.
  function scripted(n){
    const t=call.turns[plan[n]], pool=t.lines.map((l,i)=>i).filter(i=>(t.lines[i].level==='tricky')===(level==='tricky')), use=pool.length ? pool : t.lines.map((l,i)=>i).filter(i=>!t.lines[i].level)
    const i=use[Math.floor(Math.random()*use.length)]
    return {show:caption(t.lines[i],lang,call,guest),say:spoken(t.lines[i],lang,call),plain:caption(t.lines[i],lang,call,''),file:audioFile(call,plan[n],i,lang),voice:{callId:call.id,turn:plan[n],line:i},replies:replies(n)}
  }
  // On a trap the "yes" button always comes from the script, so it stays clearly pretend.
  function replies(n,ai){
    const t=call.turns[plan[n]], trap=t.stage==='trap'
    return mix(['refuse','question','agree'].map(k=>({kind:k,text:ai && !(trap && k==='agree') ? ai[k] : t.choices.find(x=>x.type===KIND[k]).text[lang]})))
  }

  async function callerSays(n,l){
    const run=g.run
    g.step=n; g.lines[n]=l; g.audio=null; setStep(n); setLine(l); setTurn('thinking'); setUnheard('')
    if(g.sound && !recorded(l.file)){ const out=await request('/api/say',{lang,pass:g.pass,...l.voice}); if(run!==g.run) return; if(out?.audio) g.audio='data:audio/mpeg;base64,'+out.audio }
    await held()
    if(run===g.run) play()
  }
  function play(){
    const run=g.run
    dropMic(); setUnheard('')
    if(!g.sound) return yourTurn()
    stop(); setTurn('speaking')
    // The microphone opens only once the caller has finished.
    speak(g.lines[g.step].say,lang,g.lines[g.step].file||'',why=>{ if(run!==g.run) return; setUnheard(why||''); yourTurn() },g.audio)
  }
  function yourTurn(){ setTurn('yours'); if(g.mic) hear() }

  async function hear(){
    const run=g.run
    if(g.hold){ g.hold.listen=true; return }
    dropMic()
    const job=g.job=listen({onLevel:setVoice,onVoice:()=>{ if(g.job===job) setNote('') }})
    setHearing(true)
    const got=await job.done
    if(run!==g.run || g.job!==job) return
    g.job=null; setHearing(false); setVoice(0)
    if(got.why==='mic'){ g.mic=false; setMic(false); return setNote(v.noMic) }
    if(got.why) return missed(run)
    setTurn('thinking'); g.reading=run
    const out=await request('/api/listen',{audio:got.audio,lang,pass:g.pass})
    if(run!==g.run) return
    g.reading=null
    await held()
    if(run!==g.run) return
    if(!out){ g.mic=false; setMic(false); setTurn('yours'); return setNote(v.noListen) }
    out.text ? reply(out.text) : missed(run)
  }
  // Not heard or not clear: ask once more, then leave it to the buttons. Never scored.
  function missed(){
    setTurn('yours')
    if(++g.misses<2){ setNote(v.again); if(g.mic) hear() }
    else { g.misses=0; g.mic=false; setMic(false); setNote(v.useButtons) }
  }

  async function reply(words,known){
    const run=fresh(), n=g.step, t=call.turns[plan[n]], trap=t.stage==='trap', last=n===plan.length-1
    setHeard({words,step:n}); setNote(''); setText(''); setEmpty(false); setTurn('thinking')
    const ends=known && (last || (trap && known==='agree'))
    const out=ends ? null : await request('/api/live',{pass:g.pass,callId:call.id,step:n,lang,level,text:redact(words,guest),
      history:g.lines.slice(0,n+1).map((l,i)=>({caller:l.plain,user:i<n ? redact(g.said[i]||'',guest) : undefined}))})
    if(run!==g.run) return
    await held()
    if(run!==g.run) return
    let kind=known||out?.user_intent
    if(kind==='unclear') return missed()
    g.misses=0; g.said[n]=words
    if(kind==='hang_up') return finish({type:'hangup',typed:words,points:2})
    if(kind==='agree' && t.stage==='opening') kind='vague'
    const share=trap && (kind==='agree' || kind==='share')
    const pick=kind ? {type:'live',kind:share?'share':kind,points:t.stage==='opening' && kind==='question' ? 2 : POINTS[kind],trap:share,typed:words} : {type:'live',unscored:true,typed:words}
    if(share || last) return finish(pick)
    g.picks=[...g.picks,{...pick,turn:plan[n]}]; setPicks(g.picks)
    if(!out) setNote(kind ? v.slow : v.slowUnscored)
    callerSays(n+1,out ? {show:out.caller_line,say:spoken({[lang]:out.caller_line},lang,call),plain:out.caller_line,voice:{text:out.caller_line,sig:out.sig},replies:replies(n+1,out.suggested_replies)} : scripted(n+1))
  }
  function finish(pick){ fresh(); g.picks=[...g.picks,{...pick,turn:plan[g.step]}]; setPicks(g.picks); saveScore(saveId,review(call,g.picks).score); setPhase('end') }

  const ring=()=>{ fresh(); Object.assign(g,{step:0,lines:[],said:[],picks:[],misses:0}); setPicks([]); setHeard(null); setNote(''); setText(''); setLine(null); setStep(0); setTyping(false); setBefore(lastScore(saveId)); setPhase('ring') }
  // Each call is counted by our server, which allows a few a day. A pass that was never answered is used for the next ring.
  async function book(){
    if(g.pass && !g.used && Date.now()-g.booked<1200000) return ''
    const t=setTimeout(()=>own.abort(),LIMIT), own=new AbortController()
    let got=null
    try{ const r=await fetch('/api/start',{method:'POST',signal:own.signal}); got=await r.json() }catch{ /* told below */ }
    clearTimeout(t)
    if(got?.pass){ Object.assign(g,{pass:got.pass,used:false,booked:Date.now()}); return '' }
    return ['site','you'].includes(got?.why) ? got.why : 'down'
  }
  async function retry(){
    if(g.asking) return
    g.asking=true; const run=g.run, why=await book(); g.asking=false
    if(g.gone || run!==g.run) return
    if(why){ setBlocked(why); setPhase('setup') } else ring()
  }
  async function begin(withMic){
    if(g.asking) return
    g.asking=true; setAsking(withMic?'mic':'type')
    try{ await start(withMic) }finally{ g.asking=false; if(!g.gone) setAsking(false) }
  }
  async function start(withMic){
    g.types=!withMic
    if(withMic && canListen()) wake() // needs the tap, so before any waiting
    const from=g.run, why=await book()
    if(g.gone || from!==g.run) return
    if(why) return setBlocked(why)
    if(!withMic){ g.mic=false; setMic(false); g.wants=false; return ring() }
    if(!canListen()){ g.mic=false; setMic(false); ring(); return setNote(v.noMic) }
    let ok=true; const run=g.run
    try{ await allow() }catch{ ok=false }
    if(g.gone || run!==g.run) return
    g.mic=g.wants=ok; setMic(ok); ring(); if(!ok) setNote(v.noMic)
  }
  const answer=()=>{ unlock(); g.used=true; if(g.wants){ wake(); g.mic=true; setMic(true) } fresh()
    flushSync(()=>{ setSince(Date.now()); setPhase('talk'); if(g.types) setTyping(true); callerSays(0,scripted(0)) })
    if(g.types) focusField(input.current) }
  async function useMic(){ // inside a tap
    if(!canListen()) return setNote(v.noMic)
    fresh(); wake(); g.mic=g.wants=true; g.misses=0; setMic(true); setTyping(false); setNote(''); setTurn('yours'); hear()
  }
  // Typing turns the microphone off until the speak button is used again.
  // The box is drawn and focused before the tap ends, or phones do not open the keyboard.
  const micOff=()=>{ if(g.reading===g.run){ fresh(); setTurn('yours') } g.reading=null; dropMic(); g.mic=false; setMic(false) }
  const openTyping=()=>{ flushSync(()=>{ micOff(); setTyping(true) }); focusField(input.current) }
  const again=()=>{ if(turn==='thinking') return; g.run++; stop(); play() }
  const send=e=>{ e.preventDefault(); if(turn==='thinking') return
    if(!text.trim()){ setEmpty(true); input.current.focus(); return }
    reply(text.trim()) }

  useImperativeHandle(control,()=>({
    back:()=>{ if(phase==='setup') return false; fresh(); setPhase('setup'); return true },
    active:()=>phase==='ring' || phase==='talk',
    canUndo:()=>false,
    // While "Stop this call?" is open nothing is heard or said.
    hold:()=>{ if(g.hold) return; const h=g.hold={listen:!!g.job}; h.promise=new Promise(r=>h.free=r); dropMic() },
    release:()=>{ const h=g.hold; if(!h) return; g.hold=null; h.free(); if(h.listen && !g.gone && phase==='talk') hear() },
    key:k=>{ if(phase==='talk' && k==='r') again(); else if(phase==='talk' && turn!=='thinking' && line?.replies[k-1]) reply(line.replies[k-1].text,line.replies[k-1].kind) }}))
  useEffect(()=>{ g.gone=false
    // A locked phone or another app: stop listening. The speak button brings it back.
    const hide=()=>{ if(document.hidden && g.job){ dropMic(); g.mic=false; setMic(false) } }
    document.addEventListener('visibilitychange',hide)
    return ()=>{ g.gone=true; fresh(); document.removeEventListener('visibilitychange',hide) } },[])
  const first=useRef(true)
  useEffect(()=>{ if(first.current){ first.current=false; return }
    window.scrollTo(0,0); document.querySelector('.talk')?.scrollTo(0,0)
    if(document.activeElement!==input.current || !input.current) // someone typing keeps the box and the keyboard
      [...document.querySelectorAll('[data-focus]')].pop()?.focus({preventScroll:true}) },[phase,step,blocked])

  if(phase==='setup' && blocked) return <section className="pad sheet">
    <h1 tabIndex="-1" data-focus>{v.blocked[blocked][0]}</h1>
    <p>{v.blocked[blocked][1]}</p>
    <div className="actions"><button className="primary big" onClick={onScripted}><Icon name="phone"/>{v.scripted}</button></div>
  </section>

  if(phase==='setup') return <section className="pad sheet">
    <h1 tabIndex="-1" data-focus>{v.title}</h1>
    <div><p>{v.how}</p>
      <p className="warn"><Icon name="alert"/><span>{v.warn}</span></p><p className="hint">{v.privacy}</p></div>
    <fieldset><legend>{c.level}</legend>{['easy','medium','tricky'].map(l=><label key={l} className={level===l?'option on':'option'}>
      <input type="radio" name="level" checked={level===l} onChange={()=>setLevel(l)}/><span><b>{c.levels[l][0]}</b><span>{c.levels[l][1]}</span></span></label>)}</fieldset>
    <div className="actions"><button className="primary big" aria-disabled={!!asking} onClick={()=>begin(true)}><Icon name="mic"/>{asking==='mic' ? v.asking : v.allow}</button>
      <button aria-disabled={!!asking} onClick={()=>begin(false)}><Icon name="type"/>{v.typeInstead}</button></div>
  </section>

  if(phase==='ring') return <section className="block ringing">
    <div className="who-calls"><p>{c.incoming}</p>
      <div className="pulse"><Icon name="phone"/></div>
      <h1 tabIndex="-1" data-focus>{c.unknown}</h1><p>XXXXX XX564</p><p className="wait" role="status">{note||c.ringHint}</p></div>
    <div className="pair"><button className="red" onClick={()=>finish({type:'decline',points:2})}><Icon name="hangup"/>{c.decline}</button>
      <button className="invert" onClick={answer}><Icon name="phone"/>{c.answer}</button></div>
  </section>

  if(phase==='end') return <Result call={call} lang={lang} u={u} picks={picks} before={before} onRetry={retry} onAnother={onAnother} says={t=>g.lines[plan.indexOf(t)].show}/>

  const said=heard && <p className="mine"><span>{c.you}</span>{heard.words}</p>
  const speaking=turn==='speaking', busy=turn==='thinking'
  return <div className="stage live-call">
    <section className="panel"><h1 className="bar"><span>{c.onCall}</span><Timer since={since}/></h1>
      <div className={speaking?'portrait live':'portrait'} aria-hidden="true"><div className="pulse"><Icon name="phone"/></div><b>{c.unknown}</b><span>XXXXX XX564</span></div>
      <div className="pair"><button aria-disabled={busy} onClick={again}><Icon name="replay"/>{c.replay}</button>
        <button onClick={()=>{ const on=g.sound=!sound; setSound(on); if(!on && speaking){ g.run++; stop(); yourTurn() } }}><Icon name={sound?'mute':'sound'}/>{sound?c.soundOff:c.soundOn}</button></div>
      <div className="hang"><button className="red" onClick={()=>finish({type:'hangup',points:2})}><Icon name="hangup"/>{c.hangup}</button></div></section>
    <div className="talk">
      <section className="pad said">
        <p className={'turn-now '+turn} role="status"><Icon name={speaking?'sound':busy?'wait':hearing?'mic':'type'}/>{speaking ? v.speaking : busy ? v.thinking : hearing ? v.speakNow : v.yours}</p>
        {heard?.step<step && said}
        {line && <p className={heard?.step===step ? 'caption past' : 'caption'} tabIndex="-1" data-focus aria-live={typing?'polite':undefined}><span className="who">{c.caller}</span>{line.show}</p>}
        {heard?.step===step && said}
        {unheard && <div className="unheard"><button onClick={()=>{ unlock(); again() }}><Icon name="sound"/>{c.tapHear}</button><p>{c.unheard[unheard]}</p></div>}
        {level==='easy' && <p className="clue"><Icon name="eye"/><span><b>{c.clue}:</b> {stage.sign[lang]}</span></p>}</section>
      <section className="block turn">
        {note && <p role="alert" className="off">{note}</p>}
        <h2>{v.orChoose}</h2>
        {line?.replies.map((x,i)=><button className="choice" key={x.kind} disabled={busy} onClick={()=>reply(x.text,x.kind)}><span className="num" aria-hidden="true">{i+1}</span><span>{x.text}</span></button>)}
        <p className="keys">{c.keys}</p></section>
      <div className="block ways-bar">
        {typing && <form id="type-reply" onSubmit={send} noValidate>
          <label htmlFor="reply">{c.you}</label><p id="reply-hint" className="hint">{u.typeHint}</p>
          {empty && <p id="reply-error" className="error" role="alert"><Icon name="alert"/>{u.typeEmpty}</p>}
          <div className="reply-row"><input id="reply" type="text" ref={input} value={text} maxLength={200} autoComplete="off" enterKeyHint="send" aria-invalid={empty} aria-describedby={empty?'reply-hint reply-error':'reply-hint'} onChange={e=>{if(g.mic) micOff();setText(e.target.value);setEmpty(false)}}/>
            <button className="invert" aria-disabled={busy} onMouseDown={e=>e.preventDefault()}>{busy?u.wait:u.send}</button></div></form>}
        {hearing && <span className="meter" aria-hidden="true"><span style={{transform:`scaleX(${Math.max(.04,voice)})`}}/></span>}
        <div className="ways">{hearing ? <button className="invert" onClick={()=>g.job?.stop()}><Icon name="check"/>{v.done}</button>
          : <button className="invert speak" disabled={turn!=='yours'} onClick={useMic}><Icon name="mic"/>{v.speak}</button>}
          <button className="invert" aria-expanded={typing} aria-controls="type-reply" onClick={openTyping}><Icon name="type"/>{v.typeInstead}</button></div>
      </div>
    </div>
  </div>
}
