import {useEffect,useImperativeHandle,useRef,useState} from 'react'
import {score} from '../lib/score.js'
import {audioFile,caption,makeRun,redact,spoken} from '../lib/call.js'
import Icon from './Icon.jsx'

function Timer({since}){
  const [now,setNow]=useState(Date.now)
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(t)},[])
  const s=Math.max(0,Math.floor((now-since)/1000))
  return <span aria-hidden="true">{Math.floor(s/60)}:{String(s%60).padStart(2,'0')}</span>
}

// phase: name -> ring -> talk (choice, then feedback) -> end
export default function CallDrill({call,lang,u,name,setName,speak,stop,onHome,control}){
  const c=u.call
  const [phase,setPhase]=useState('name'), [level,setLevel]=useState('easy'), [run,setRun]=useState(null)
  const [picks,setPicks]=useState([]), [feedback,setFeedback]=useState(false), [since,setSince]=useState(0)
  const [sound,setSound]=useState(true), [badName,setBadName]=useState(false)
  const [text,setText]=useState(''), [busy,setBusy]=useState(false), [off,setOff]=useState(false), [empty,setEmpty]=useState(false)
  const request=useRef(null), nameInput=useRef(null), replyInput=useRef(null)

  const last=picks[picks.length-1], guest=name.trim()
  const id=feedback ? last.turn : (last?.to || call.start), turn=call.turns[id]
  const line=run && turn.lines[run[id].line]
  const say=(tid=id,r=run)=>{ const l=call.turns[tid].lines[r[tid].line]; speak(spoken(l,lang,call),lang,`/audio/${audioFile(call,tid,r[tid].line,lang)}`) }
  const cancel=()=>{request.current?.abort();request.current=null;setBusy(false)}
  const clear=()=>{cancel();setText('');setEmpty(false)}

  const ring=()=>{stop();clear();setOff(false);setPicks([]);setFeedback(false);setRun(makeRun(call,level,run));setPhase('ring')}
  const toRing=e=>{ e?.preventDefault()
    if(guest && !/^[\p{L}\p{M}\s.'’\u200c\u200d-]+$/u.test(guest)){ setBadName(true); nameInput.current.focus(); return }
    ring() }
  const answer=()=>{setSince(Date.now());setPhase('talk');if(sound) say()}
  const add=p=>{stop();clear();setPicks([...picks,p])}
  const choose=(choice,ai,typed)=>{add({...choice,turn:id,ai,typed});setFeedback(true)}
  const quit=type=>{add({type,points:2,turn:id,to:null});setFeedback(false);setPhase('end')}
  const go=()=>{ stop(); setFeedback(false); if(last.to){ if(sound) say(last.to) } else setPhase('end') }

  // Returns false when there is nothing left to undo here.
  function back(){
    stop()
    if(busy){ cancel(); return true }
    clear()
    if(phase==='name') return false
    if(!picks.length){ setPhase(phase==='ring'?'name':'ring'); return true }
    setPicks(picks.slice(0,-1)); setFeedback(false); setPhase(last.type==='decline'?'ring':'talk')
    if(last.typed) setText(last.typed)
    return true
  }
  useImperativeHandle(control,()=>({back,
    hasProgress:()=>phase!=='end' && (picks.length>0 || busy || !!text.trim()),
    key:k=>{ if(phase!=='talk') return
      if(k==='r') say()
      else if(!feedback && !busy && ['1','2','3'].includes(k)) choose(run[id].order[k-1]) }}))
  useEffect(()=>()=>request.current?.abort(),[])

  const first=useRef(true)
  useEffect(()=>{ if(first.current){ first.current=false; return }
    window.scrollTo(0,0)
    ;[...document.querySelectorAll('[data-focus]')].pop()?.focus({preventScroll:true}) },[phase,picks.length,feedback])

  async function send(e){
    e.preventDefault()
    if(busy) return
    if(!text.trim()){ setEmpty(true); replyInput.current.focus(); return }
    const ctrl=request.current=new AbortController(), timer=setTimeout(()=>ctrl.abort(),8000)
    setBusy(true); setEmpty(false)
    try{
      const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctrl.signal,
        body:JSON.stringify({scenarioId:call.id,stepId:id,line:run[id].line,userText:redact(text,guest),lang})})
      if(!r.ok) throw new Error()
      const out=await r.json()
      const type={safe:'check',unsure:'ask',risky:'go'}[out.verdict]
      if(!type) throw new Error()
      if(request.current===ctrl) choose(turn.choices.find(x=>x.type===type),out,text)
    }catch{ if(request.current===ctrl){ setOff(true); setBusy(false) } }
    clearTimeout(timer)
  }

  if(phase==='name') return <form onSubmit={toRing} noValidate>
    <h1 tabIndex="-1" data-focus>{c.setup}</h1>
    <label htmlFor="guest">{c.name}</label><p id="guest-hint">{c.nameHint}</p>
    {badName && <p id="guest-error" className="error" role="alert"><b aria-hidden="true">! </b>{c.nameBad}</p>}
    <input id="guest" ref={nameInput} value={name} maxLength={20} autoComplete="off" spellCheck="false" aria-invalid={badName} aria-describedby={badName?'guest-hint guest-error':'guest-hint'} onChange={e=>{setName(e.target.value);setBadName(false)}}/>
    <fieldset><legend>{c.level}</legend>{['easy','medium','tricky'].map(l=><label key={l} className={level===l?'option on':'option'}>
      <input type="radio" name="level" checked={level===l} onChange={()=>setLevel(l)}/><span><b>{c.levels[l][0]}</b><span>{c.levels[l][1]}</span></span></label>)}</fieldset>
    <button className="primary">{u.go}</button>
    <button type="button" onClick={()=>{setName('');setBadName(false);ring()}}>{c.skip}</button>
  </form>

  if(phase==='ring') return <div className="phone-screen ringing">
    <p>{c.incoming}</p>
    <div className="avatar"><Icon name="person"/></div>
    <h1 tabIndex="-1" data-focus>{c.unknown}</h1><p>XXXXX XX564</p>
    <p>{c.ringHint}</p>
    <div className="pair"><button className="decline" onClick={()=>quit('decline')}><Icon name="hangup"/>{c.decline}</button>
      <button className="answer" onClick={answer}><Icon name="phone"/>{c.answer}</button></div>
  </div>

  if(phase==='end'){
    const trapped=picks.find(p=>p.trap), how=trapped?'trapped':last.type==='decline'?'decline':last.type==='hangup'?'hangup':'finished'
    const met=how==='decline' ? [] : [...new Set(picks.map(p=>p.turn))]
    const tactics=[...new Set(met.map(t=>call.turns[t].tactic))]
    const trapTurn=met.find(t=>call.turns[t].stage==='trap')
    return <>
      <h1 tabIndex="-1" data-focus>{c.end[how][0]}</h1><p>{c.end[how][1]}</p>
      <p className="card score"><b>{u.score}: {score(picks)}%</b></p>
      <h2>{c.trapTitle}</h2>
      <div className="card"><p>{call.trap[lang]}</p>{trapTurn ? <blockquote>{caption(call.turns[trapTurn].lines[run[trapTurn].line],lang,call,guest)}</blockquote> : <p><b>{c.before}</b></p>}</div>
      {tactics.length>0 && <><h2>{c.tacticTitle}</h2>
        {tactics.map(k=>{ const t=met.find(m=>call.turns[m].tactic===k); return <div className="card" key={k}><h3>{c.tactics[k]}</h3>
          <blockquote>{caption(call.turns[t].lines[run[t].line],lang,call,guest)}</blockquote><p>{call.turns[t].sign[lang]}</p></div> })}</>}
      <h2>{c.sayTitle}</h2><p className="card says"><b>{call.say[lang]}</b></p>
      <p className="card">{u.help}</p>
      <button className="primary" onClick={ring}>{c.retry}</button>
      <button onClick={onHome}>{u.again}</button>
    </>
  }

  const mood=feedback && ['risky','unsure','safe'][last.points]
  return <>
    <div className="phone-screen talking"><div className="avatar"><Icon name="person"/></div>
      <div><h1>{c.unknown}</h1><p>{c.onCall} <Timer since={since}/></p></div></div>
    <p className="card says" tabIndex="-1" data-focus><span className="who">{c.caller}</span>{caption(line,lang,call,guest)}</p>
    {!feedback && level==='easy' && <p className="clue"><Icon name="eye"/><span><b>{c.clue}:</b> {turn.sign[lang]}</span></p>}
    {feedback && <>
      <p className="card mine"><span className="who">{c.you}</span>{last.typed || last.text[lang]}</p>
      {last.ai && <p className="card says"><span className="who">{c.caller}</span>{last.ai.reply}</p>}
      <div className={'card feedback '+mood} tabIndex="-1" data-focus><h2><Icon name={{safe:'check',unsure:'eye',risky:'alert'}[mood]}/>{c.moods[mood]}</h2>
        <p>{last.ai && !last.trap ? last.ai.tip : last.feedback[lang]}</p></div>
      <button className="primary" onClick={go}>{u.go}</button></>}
    {!feedback && <>
      <h2>{u.choose}</h2>
      {run[id].order.map((x,i)=><button className="choice" key={x.type} disabled={busy} onClick={()=>choose(x)}><span className="num" aria-hidden="true">{i+1}</span><span>{x.text[lang]}</span></button>)}
      <button className="decline" onClick={()=>quit('hangup')}><Icon name="hangup"/>{c.hangup}</button></>}
    <div className="pair"><button onClick={()=>say()}><Icon name="sound"/>{c.replay}</button>
      <button onClick={()=>{ if(sound) stop(); setSound(!sound) }}><Icon name={sound?'sound':'mute'}/>{sound?c.soundOff:c.soundOn}</button></div>
    {!feedback && (off ? <p role="alert" className="card">{u.off}</p>
      : <form onSubmit={send} noValidate>
        <label htmlFor="reply">{u.type}</label><p id="reply-hint">{u.typeHint}</p>
        {empty && <p id="reply-error" className="error" role="alert"><b aria-hidden="true">! </b>{u.typeEmpty}</p>}
        <input id="reply" ref={replyInput} value={text} maxLength={200} autoComplete="off" readOnly={busy} aria-invalid={empty} aria-describedby={empty?'reply-hint reply-error':'reply-hint'} onChange={e=>{setText(e.target.value);setEmpty(false)}}/>
        <button aria-disabled={busy}>{busy?u.wait:u.send}</button></form>)}
  </>
}
