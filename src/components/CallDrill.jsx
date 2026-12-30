import {useEffect,useImperativeHandle,useRef,useState} from 'react'
import {score} from '../lib/score.js'
import {audioFile,caption,makeRun,redact,spoken} from '../lib/call.js'
import {speak,stop} from '../lib/voice.js'
import Icon from './Icon.jsx'

const moods=['risky','unsure','safe'], moodIcon={safe:'check',unsure:'eye',risky:'alert'}

function Timer({since}){
  const [now,setNow]=useState(Date.now)
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(t)},[])
  const s=Math.max(0,Math.floor((now-since)/1000))
  return <span aria-hidden="true">{Math.floor(s/60)}:{String(s%60).padStart(2,'0')}</span>
}

// phase: name -> ring -> talk (choice, then feedback) -> end
export default function CallDrill({call,lang,u,name,setName,onAnother,control}){
  const c=u.call
  const [phase,setPhase]=useState('name'), [level,setLevel]=useState(call.level), [run,setRun]=useState(null)
  const [picks,setPicks]=useState([]), [feedback,setFeedback]=useState(false), [since,setSince]=useState(0)
  const [speaking,setSpeaking]=useState(false)
  const [sound,setSound]=useState(true), [badName,setBadName]=useState(false)
  const [text,setText]=useState(''), [busy,setBusy]=useState(false), [off,setOff]=useState(false), [empty,setEmpty]=useState(false)
  const request=useRef(null), nameInput=useRef(null), replyInput=useRef(null)

  const last=picks[picks.length-1], guest=name.trim()
  const id=feedback ? last.turn : (last?.to || call.start), turn=call.turns[id]
  const line=run && turn.lines[run[id].line]
  const say=(tid=id,r=run)=>{ const l=call.turns[tid].lines[r[tid].line]
    speak(spoken(l,lang,call),lang,`/audio/${audioFile(call,tid,r[tid].line,lang)}`,()=>setSpeaking(false)); setSpeaking(true) }
  const cancel=()=>{request.current?.abort();request.current=null;setBusy(false)}
  const clear=()=>{cancel();setText('');setEmpty(false)}

  const ring=()=>{stop();clear();setOff(false);setPicks([]);setFeedback(false);setRun(makeRun(call,level,run));setPhase('ring')}
  const toRing=e=>{ e?.preventDefault()
    if(guest && !/^[\p{L}\p{M}\s.'’\u200c\u200d-]+$/u.test(guest)){ setBadName(true); nameInput.current.focus(); return }
    ring() }
  const answer=()=>{setSince(Date.now());setPhase('talk');if(sound) say()}
  const add=p=>{stop();clear();setPicks([...picks,p])}
  const choose=(choice,ai,typed)=>{add({...choice,turn:id,ai,typed});setFeedback(true)}
  const quit=type=>{add({type,points:2,turn:id,to:null,after:feedback});setFeedback(false);setPhase('end')}
  const go=()=>{ stop(); setFeedback(false); if(last.to){ if(sound) say(last.to) } else setPhase('end') }

  // Returns false when there is nothing left to undo here.
  function back(){
    stop()
    if(busy){ cancel(); return true }
    clear()
    if(phase==='name') return false
    if(!picks.length){ setPhase(phase==='ring'?'name':'ring'); return true }
    setPicks(picks.slice(0,-1)); setFeedback(!!last.after); setPhase(last.type==='decline'?'ring':'talk')
    if(last.typed) setText(last.typed)
    return true
  }
  useImperativeHandle(control,()=>({back,
    hasProgress:()=>phase!=='end' && (picks.length>0 || busy || !!text.trim()),
    key:k=>{ if(phase!=='talk') return
      if(k==='r') say()
      else if(!feedback && !busy && ['1','2','3'].includes(k)) choose(run[id].order[k-1]) }}))
  useEffect(()=>()=>{request.current?.abort();stop()},[])

  const first=useRef(true)
  useEffect(()=>{ if(first.current){ first.current=false; return }
    window.scrollTo(0,0)
    ;document.querySelector('.talk')?.scrollTo(0,0)
    ;[...document.querySelectorAll('[data-focus]')].pop()?.focus({preventScroll:true}) },[phase,picks.length,feedback])

  async function send(e){
    e.preventDefault()
    if(busy) return
    if(!text.trim()){ setEmpty(true); replyInput.current.focus(); return }
    const ctrl=request.current=new AbortController(), timer=setTimeout(()=>ctrl.abort(),14000)
    setBusy(true); setEmpty(false); setOff(false)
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

  if(phase==='name') return <form className="pad sheet" onSubmit={toRing} noValidate>
    <h1 tabIndex="-1" data-focus>{c.setup}</h1>
    <div><label htmlFor="guest">{c.name}</label><p id="guest-hint" className="hint">{c.nameHint}</p>
    {badName && <p id="guest-error" className="error" role="alert"><Icon name="alert"/>{c.nameBad}</p>}
    <input id="guest" ref={nameInput} value={name} maxLength={20} autoComplete="off" spellCheck="false" aria-invalid={badName} aria-describedby={badName?'guest-hint guest-error':'guest-hint'} onChange={e=>{setName(e.target.value);setBadName(false)}}/></div>
    <fieldset><legend>{c.level}</legend>{['easy','medium','tricky'].map(l=><label key={l} className={level===l?'option on':'option'}>
      <input type="radio" name="level" checked={level===l} onChange={()=>setLevel(l)}/><span><b>{c.levels[l][0]}</b><span>{c.levels[l][1]}</span></span></label>)}</fieldset>
    <div className="actions"><button className="primary big">{u.go}</button>
    <button type="button" onClick={()=>{setName('');setBadName(false);ring()}}>{c.skip}</button></div>
  </form>

  if(phase==='ring') return <section className="block ringing">
    <div className="who-calls"><p>{c.incoming}</p>
      <div className="pulse"><Icon name="phone"/></div>
      <h1 tabIndex="-1" data-focus>{c.unknown}</h1><p>XXXXX XX564</p><p className="wait">{c.ringHint}</p></div>
    <div className="pair"><button className="red" onClick={()=>quit('decline')}><Icon name="hangup"/>{c.decline}</button>
      <button className="invert" onClick={answer}><Icon name="phone"/>{c.answer}</button></div>
  </section>

  if(phase==='end'){
    const trapped=picks.find(p=>p.trap), how=trapped?'trapped':last.type==='decline'?'decline':last.type==='hangup'?'hangup':'finished'
    const met=how==='decline' ? [] : [...new Set(picks.map(p=>p.turn))]
    const trapTurn=met.find(t=>call.turns[t].stage==='trap'), points=score(picks)
    const quote=t=><blockquote>{caption(call.turns[t].lines[run[t].line],lang,call,guest)}</blockquote>
    return <div className="outcome"><div className="side">
      <section className="block result"><h1 tabIndex="-1" data-focus>{c.end[how][0]}</h1>
        <div className="ring" role="img" aria-label={u.score+': '+points+'%'}><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle className="fill" cx="60" cy="60" r="52" pathLength="100" strokeDasharray={points+' 100'}/></svg><b aria-hidden="true">{points}%</b></div>
        <p>{c.end[how][1]}</p></section>
      <div className="pad actions"><button className="primary big" onClick={ring}>{c.retry}</button>
        <button onClick={onAnother}>{u.another}</button></div></div>
      <section className="pad learn">
        <h2>{c.sayTitle}</h2><p className="say">{call.say[lang]}</p>
        <h2>{c.trapTitle}</h2><p>{call.trap[lang]}</p>{trapTurn ? quote(trapTurn) : <p><b>{c.before}</b></p>}
        {met.length>0 && <><h2>{c.timeline}</h2>
          <ol className="timeline">{met.map((t,i)=>{ const {tactic,sign}=call.turns[t], first=met.findIndex(m=>call.turns[m].sign[lang]===sign[lang])===i, mine=picks.filter(p=>p.turn===t)
            return <li key={t}><h3>{c.tactics[tactic]}</h3>{quote(t)}
              {first && <p>{sign[lang]}</p>}
              {mine.map((p,k)=>{ const m=moods[p.points]; return <p className={'reply '+m} key={k}><Icon name={moodIcon[m]}/><span><b>{c.moods[m]}:</b> {p.type==='hangup' ? c.hungup : p.typed || p.text[lang]}</span></p> })}</li> })}</ol></>}
        <p className="help">{u.help}</p></section>
    </div>
  }

  const mood=feedback && moods[last.points]
  return <div className="stage">
    <section className="panel"><h1 className="bar"><span>{c.onCall}</span><Timer since={since}/></h1>
      <div className={speaking?'portrait live':'portrait'} aria-hidden="true"><div className="pulse"><Icon name="phone"/></div><b>{c.unknown}</b><span>XXXXX XX564</span></div>
      <div className="pair"><button onClick={()=>say()}><Icon name="replay"/>{c.replay}</button>
        <button onClick={()=>{ if(sound) stop(); setSound(!sound) }}><Icon name={sound?'mute':'sound'}/>{sound?c.soundOff:c.soundOn}</button></div>
      {(!feedback || last.to) && <div className="hang"><button className="red" onClick={()=>quit('hangup')}><Icon name="hangup"/>{c.hangup}</button></div>}</section>
    <div className="talk">
      <section className="pad said"><p className={speaking?'status live':'status'}>{speaking && <span className="bars" aria-hidden="true"><i/><i/><i/><i/><i/></span>}{speaking?c.speaking:c.caller}</p>
        <p className={feedback?'caption past':'caption'} tabIndex="-1" data-focus>{caption(line,lang,call,guest)}</p>
        {!feedback && level==='easy' && <p className="clue"><Icon name="eye"/><span><b>{c.clue}:</b> {turn.sign[lang]}</span></p>}</section>
      {feedback ? <section className={'pad after '+mood}>
          <p className="mine"><span>{c.you}</span>{last.typed || last.text[lang]}</p>
          {last.ai && <p className="theirs"><span>{c.caller}</span>{last.ai.reply}</p>}
          <div className="feedback" tabIndex="-1" data-focus><h2><Icon name={moodIcon[mood]}/>{c.moods[mood]}</h2>
            <p>{last.ai && !last.trap ? last.ai.tip : last.feedback[lang]}</p></div>
          <button className="primary big" onClick={go}>{u.go}</button></section>
        : <section className="block turn" onPointerMove={e=>{ if(e.pointerType==='mouse' && (e.movementX||e.movementY)) e.currentTarget.classList.add('moved') }}><h2>{c.say}</h2>
            {run[id].order.map((x,i)=><button className="choice" key={x.type} disabled={busy} onClick={()=>choose(x)}><span className="num" aria-hidden="true">{i+1}</span><span>{x.text[lang]}</span></button>)}
            {off && <p role="alert" className="off">{u.off}</p>}
            <details key={id}><summary><Icon name="type"/>{c.type}</summary><form onSubmit={send} noValidate>
                <label htmlFor="reply">{c.you}</label><p id="reply-hint" className="hint">{u.typeHint}</p>
                {empty && <p id="reply-error" className="error" role="alert"><Icon name="alert"/>{u.typeEmpty}</p>}
                <div className="reply-row"><input id="reply" ref={replyInput} value={text} maxLength={200} autoComplete="off" readOnly={busy} aria-invalid={empty} aria-describedby={empty?'reply-hint reply-error':'reply-hint'} onChange={e=>{setText(e.target.value);setEmpty(false)}}/>
                <button className="invert" aria-disabled={busy} onMouseDown={e=>e.preventDefault()}>{busy?u.wait:u.send}</button></div></form></details>
            <p className="keys">{c.keys}</p></section>}
    </div>
  </div>
}
