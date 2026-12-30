import {useEffect,useRef,useState} from 'react'
import drills from './data/scenarios.json'
import calls from './data/calls.json'
import {LANGS,UI} from './data/ui.js'
import {score} from './lib/score.js'
import {loadLang,saveLang} from './lib/lang.js'
import Icon from './components/Icon.jsx'
import DrillArt from './components/DrillArt.jsx'
import CallDrill from './components/CallDrill.jsx'

let player
const stop = () => { player?.pause(); window.speechSynthesis?.cancel() }
const browserVoice = (t,lang) => { if(!window.speechSynthesis) return
  const u=new SpeechSynthesisUtterance(t); u.lang=lang+'-IN'; speechSynthesis.speak(u) }
const speak = (t,lang,file) => { stop(); if(!file) return browserVoice(t,lang)
  player=new Audio(file); player.play().catch(e=>{ if(e.name!=='AbortError') browserVoice(t,lang) }) }
const shuffle = a => [...a].sort(()=>Math.random()-.5)

export default function App(){
  const [saved]=useState(loadLang)
  const [lang,setLang]=useState(saved||'en'), u=UI[lang]
  const [guest,setGuest]=useState(''), callRef=useRef(null) // guest name: memory only, never saved or sent
  // screen: lang -> home -> intro -> call (new format) or drill (first format; the result is a drill with every step answered)
  const [screen,setScreen]=useState(saved?'home':'lang'), [firstRun,setFirstRun]=useState(!saved)
  const [drill,setDrill]=useState(null), [picks,setPicks]=useState([]), [orders,setOrders]=useState([])
  const [text,setText]=useState(''), [ai,setAi]=useState(null), [busy,setBusy]=useState(false), [off,setOff]=useState(false), [empty,setEmpty]=useState(false)
  const request=useRef(null), dialog=useRef(null), input=useRef(null)

  const step=screen==='drill' ? drill.steps[picks.length] : null
  const finished=screen==='drill' && !step
  const canBack=screen==='intro' || screen==='drill' || screen==='call' || (screen==='lang' && !firstRun)
  const hasProgress=!!step && (picks.length>0 || !!ai || !!text.trim())

  const clearReply=()=>{request.current?.abort();request.current=null;setBusy(false);setAi(null);setText('');setEmpty(false)}
  const chooseLang=l=>{setLang(l);saveLang(l);setFirstRun(false);setScreen('home')}
  const open=d=>{setDrill(d);setScreen('intro')}
  const start=()=>{ if(drill.kind==='call') return setScreen('call')
    clearReply();setPicks([]);setOff(false);setOrders(drill.steps.map(s=>shuffle(s.choices)));setScreen('drill')}
  const next=p=>{stop();clearReply();setPicks([...picks,p])}
  const goHome=()=>{stop();clearReply();setPicks([]);setDrill(null);setScreen('home')}
  const home=()=>{ if(hasProgress || (screen==='call' && callRef.current.hasProgress())){ stop(); dialog.current.showModal() } else goHome() }
  // One Back for the button, Esc and the phone's own back button.
  function back(){
    if(screen==='call'){ if(!callRef.current.back()) setScreen('intro'); return }
    stop()
    if(screen==='lang' || screen==='intro') return goHome()
    if(ai || busy){ const typed=text; clearReply(); return setText(typed) }
    clearReply()
    if(picks.length) setPicks(picks.slice(0,-1)) // removes the last choice and its points
    else setScreen('intro')
  }
  const replay=()=>ai ? speak(ai.reply,lang) : speak(step.scammer[lang],lang,`/audio/${drill.id}-${picks.length}-${lang}.mp3`)

  async function send(e){
    e.preventDefault()
    if(busy) return
    if(!text.trim()){ setEmpty(true); input.current.focus(); return }
    const ctrl=request.current=new AbortController()
    const timer=setTimeout(()=>ctrl.abort(),8000)
    setBusy(true); setEmpty(false)
    try{
      const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({scenarioId:drill.id,stepId:picks.length,userText:text,lang}),signal:ctrl.signal})
      if(!r.ok) throw new Error()
      const out=await r.json()
      if(request.current===ctrl) setAi(out)
    }catch{ if(request.current===ctrl) setOff(true) }
    clearTimeout(timer)
    if(request.current===ctrl) setBusy(false) // otherwise the person has already moved on
  }

  useEffect(()=>{document.documentElement.lang=lang},[lang])

  // Move focus to the new heading (or reply) so screen readers announce it.
  const mounted=useRef(false)
  useEffect(()=>{
    if(!mounted.current){ mounted.current=true; return }
    window.scrollTo(0,0)
    ;[...document.querySelectorAll('[data-focus]')].pop()?.focus()
  },[screen,picks.length,!!ai])

  // Shortcuts. They only repeat what visible buttons do.
  useEffect(()=>{
    const key=e=>{
      if(e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if(dialog.current?.open || e.target.closest?.('input,textarea,select')) return
      if(e.key==='Escape' && canBack) back()
      else if(screen==='call') callRef.current.key(e.key.toLowerCase())
      else if(step && e.key.toLowerCase()==='r') replay()
      else if(step && !ai && !busy && ['1','2','3'].includes(e.key)){ const c=orders[picks.length][e.key-1]; if(c) next(c) }
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  })

  // Phone back button: keep one spare history entry while there is somewhere to go back to.
  useEffect(()=>{
    if(canBack && !history.state?.guard) history.pushState({guard:true},'')
    if(!canBack && history.state?.guard) history.back()
    const pop=()=>{
      if(!canBack || history.state?.guard) return
      history.pushState({guard:true},'')
      if(dialog.current?.open) dialog.current.close(); else back()
    }
    window.addEventListener('popstate',pop)
    return ()=>window.removeEventListener('popstate',pop)
  })

  return <>
    <header>
      {firstRun
        ? <p className="banner"><span lang="en">PRACTICE ONLY</span> · <span lang="hi">सिर्फ़ अभ्यास</span> · <span lang="kn">ಕೇವಲ ಅಭ್ಯಾಸ</span></p>
        : <p className="banner">{u.practice}</p>}
      {(canBack || screen==='home') && <nav>
        {canBack && <button className="nav" onClick={back}><Icon name="back"/>{u.back}</button>}
        {canBack && <button className="nav" onClick={home}><Icon name="home"/>{u.home}</button>}
        {screen==='home' && <><span className="brand"><Icon name="shield"/>ScamDrill</span>
          <button className="nav" onClick={()=>setScreen('lang')}><Icon name="globe"/>{u.language}</button></>}
      </nav>}
    </header>
    <main key={screen}>
      {screen==='lang' && <>
        <h1 tabIndex="-1" data-focus>{firstRun
          ? <><span lang="en">Choose your language</span><span lang="hi">अपनी भाषा चुनें</span><span lang="kn">ನಿಮ್ಮ ಭಾಷೆ ಆರಿಸಿ</span></>
          : {en:'Choose your language',hi:'अपनी भाषा चुनें',kn:'ನಿಮ್ಮ ಭಾಷೆ ಆರಿಸಿ'}[lang]}</h1>
        {LANGS.map(([c,n])=>{ const on=!firstRun && lang===c
          return <button key={c} className={on?'choice on':'choice'} aria-current={on||undefined} onClick={()=>chooseLang(c)}>
            <span className="glyph" lang={c} aria-hidden="true">{{en:'A',hi:'अ',kn:'ಅ'}[c]}</span><span className="name" lang={c}>{n}</span>{on && <span className="picked"><Icon name="check"/>{u.selected}</span>}</button>})}</>}

      {screen==='home' && <>
        <div className="hero"><div><h1 tabIndex="-1" data-focus>{u.homeTitle}</h1><p>{u.homeText}</p></div><Icon name="shield"/></div>
        <ul className="drills">{[...calls,...drills].map(d=><li key={d.id}><button className="drill" onClick={()=>open(d)}>
          <span className={'tile '+d.id}><DrillArt id={d.id}/></span><span className="about"><b>{d.title[lang]}</b><span>{d.about[lang]}</span><span className="meta">{d.turns ? u.call.length : u.steps(d.steps.length)}</span></span><Icon name="next"/></button></li>)}</ul></>}

      {screen==='intro' && <>
        <h1 tabIndex="-1" data-focus>{u.introTitle}</h1>
        <div className="card scene"><div className={'tile '+drill.id}><DrillArt id={drill.id}/></div><p><b>{drill.title[lang]}</b><br/>{drill.about[lang]}</p></div>
        <ul className="points">{u.intro.map(t=><li key={t}><Icon name="check"/><span>{t}</span></li>)}</ul>
        <button className="primary" onClick={start}>{u.start}</button></>}

      {screen==='call' && <CallDrill control={callRef} call={drill} lang={lang} u={u} name={guest} setName={setGuest} speak={speak} stop={stop} onHome={goHome}/>}

      {step && <>
        <p className="meta">{u.step(picks.length+1,drill.steps.length)}</p>
        <div className="progress" aria-hidden="true">{drill.steps.map((s,i)=><i key={i} className={i<=picks.length?'done':''}/>)}</div>
        <h1 tabIndex="-1" data-focus>{drill.title[lang]}</h1><img src="/art/phone-call.svg" alt=""/>
        {ai ? <><p className="card" tabIndex="-1" data-focus>{ai.reply}<br/><b>{u.tip}:</b> {ai.tip}</p>
            <button onClick={replay}><Icon name="sound"/>{u.play}</button>
            <button className="primary" onClick={()=>next({points:{safe:2,unsure:1,risky:0}[ai.verdict]})}>{u.go}</button></>
          : <><p className="card says">{step.scammer[lang]}</p>
            <button onClick={replay}><Icon name="sound"/>{u.play}</button>
            <h2>{u.choose}</h2>
            {orders[picks.length].map((c,i)=><button className="choice" key={c.text.en} disabled={busy} onClick={()=>next(c)}><span className="num" aria-hidden="true">{i+1}</span><span>{c.text[lang]}</span></button>)}
            {off ? <p role="alert" className="card">{u.off}</p>
              : <form onSubmit={send} noValidate>
                <label htmlFor="reply">{u.type}</label><p id="reply-hint">{u.typeHint}</p>
                {empty && <p id="reply-error" className="error" role="alert"><b aria-hidden="true">! </b>{u.typeEmpty}</p>}
                <input id="reply" ref={input} value={text} maxLength={200} autoComplete="off" readOnly={busy} aria-invalid={empty} aria-describedby={empty?'reply-hint reply-error':'reply-hint'} onChange={e=>{setText(e.target.value);setEmpty(false)}}/>
                <button aria-disabled={busy}>{busy?u.wait:u.send}</button></form>}</>}</>}

      {finished && <>
        <h1 tabIndex="-1" data-focus>{u.score}: {score(picks)}%</h1><img src="/art/well-done.svg" alt=""/>
        {drill.steps.map((s,i)=><p className="card" key={i}><b>{u.sign}:</b> {s.redFlag[lang]}{picks[i].feedback && <><br/>{picks[i].feedback[lang]}</>}</p>)}
        <p className="card">{u.help}</p>
        <button className="primary" onClick={goHome}>{u.again}</button></>}
    </main>
    <dialog ref={dialog} aria-labelledby="leave-title" aria-describedby="leave-text">
      <p className="banner">{u.practice}</p>
      <h2 id="leave-title">{u.leaveTitle}</h2><p id="leave-text">{u.leaveText}</p>
      <button className="primary" onClick={()=>dialog.current.close()}>{u.stay}</button>
      <button onClick={()=>{dialog.current.close();goHome()}}>{u.leave}</button>
    </dialog>
  </>
}
