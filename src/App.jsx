import {useEffect,useRef,useState} from 'react'
import raw from './data/calls.json'
import parts from './data/parts.json'
import {LANGS,UI} from './data/ui.js'
import {PLAN,resolveCalls} from './lib/call.js'
import {loadLang,saveLang} from './lib/lang.js'
import {pause,resume,stop} from './lib/voice.js'
import Icon from './components/Icon.jsx'
import CallDrill from './components/CallDrill.jsx'
import LiveCall from './components/LiveCall.jsx'

const calls=resolveCalls(raw,parts)
const PICK={en:'Choose your language',hi:'अपनी भाषा चुनें',kn:'ನಿಮ್ಮ ಭಾಷೆ ಆರಿಸಿ'}

export default function App(){
  const [saved]=useState(loadLang)
  const [lang,setLang]=useState(saved||'en'), u=UI[lang]
  // screen: lang -> home -> intro -> call
  const [screen,setScreen]=useState(saved?'home':'lang'), [firstRun,setFirstRun]=useState(!saved)
  const [call,setCall]=useState(null), [surprise,setSurprise]=useState(false), [live,setLive]=useState(false)
  const [guest,setGuest]=useState(''), [canUndo,setCanUndo]=useState(false) // guest: memory only, never saved or sent
  const drill=useRef(null), dialog=useRef(null), lastId=useRef(null)
  const canBack=screen==='intro' || screen==='call' || (screen==='lang' && !firstRun)

  const chooseLang=l=>{setLang(l);saveLang(l);setFirstRun(false);setScreen('home')}
  const open=(c,isSurprise)=>{stop();setCall(c);setSurprise(isSurprise);setScreen('intro')}
  const takeCall=()=>{const left=calls.filter(c=>c.id!==lastId.current);open(left[Math.floor(Math.random()*left.length)],true)}
  const start=talk=>{setLive(talk);lastId.current=call.id;setScreen('call')}
  const goHome=()=>{stop();setCall(null);setFirstRun(false);setScreen('home')}
  // Leaving a call that is under way always asks first. The caller waits meanwhile.
  const ask=()=>{ pause(); drill.current.hold?.(); setCanUndo(drill.current.canUndo()); dialog.current.showModal() }
  const active=()=>screen==='call' && drill.current.active()
  const home=()=>active() ? ask() : goHome()
  // One Back for the button, Esc and the phone's own back button.
  const back=()=>{ if(active()) ask(); else if(screen!=='call') goHome(); else if(!drill.current.back()) setScreen('intro') }

  useEffect(()=>{document.documentElement.lang=lang},[lang])

  // Move focus to the new heading so screen readers announce it.
  const mounted=useRef(false)
  useEffect(()=>{
    if(!mounted.current){ mounted.current=true; return }
    window.scrollTo(0,0)
    ;[...document.querySelectorAll('[data-focus]')].pop()?.focus({preventScroll:true})
  },[screen,live])

  // Shortcuts. They only repeat what visible buttons do.
  useEffect(()=>{
    const key=e=>{
      if(e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if(dialog.current?.open || e.target.closest?.('input,textarea,select')) return
      if(e.key==='Escape' && canBack){ e.preventDefault(); back() } // or this same press would close the question again
      else if(screen==='call') drill.current.key(e.key.toLowerCase())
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

  return <div className={'app '+screen}>
    <header>{firstRun
      ? <p className="banner all"><span lang="en">PRACTICE ONLY</span> <span lang="hi">सिर्फ़ अभ्यास</span> <span lang="kn">ಕೇವಲ ಅಭ್ಯಾಸ</span></p>
      : <p className="banner">{u.practice}</p>}
    <nav><button className="brand" aria-label={'ScamDrill, '+u.home} onClick={home}><img src="/logo.svg" alt="" width="32" height="32"/>ScamDrill</button>
      <div className="tools">{canBack && <><button className="small" onClick={back}><Icon name="back"/>{u.back}</button>
        <button className="small" onClick={home}><Icon name="home"/>{u.home}</button></>}
        {screen==='home' && <button className="small" onClick={()=>setScreen('lang')}><Icon name="globe"/>{u.language}</button>}</div></nav></header>
    <main key={screen}>
      {screen==='lang' && <section className="pad sheet">
        <h1 tabIndex="-1" data-focus>{firstRun ? LANGS.map(([c])=><span key={c} lang={c}>{PICK[c]}</span>) : PICK[lang]}</h1>
        {LANGS.map(([c,n])=>{ const on=!firstRun && lang===c
          return <button key={c} className={on?'language on':'language'} aria-current={on||undefined} onClick={()=>chooseLang(c)}>
            <span lang={c}>{n}</span>{on ? <span className="picked"><Icon name="check"/>{u.selected}</span> : <Icon name="next"/>}</button>})}</section>}

      {screen==='home' && <>
        <section className="hero">
          <svg className="handset" viewBox="0 0 170 170" aria-hidden="true"><path d="M20 62c-14-22-8-46 12-52 10-3 18 4 22 14l8 24c3 9 0 16-8 21l-10 7c10 24 28 42 52 52l7-10c5-8 12-11 21-8l24 8c10 4 17 12 14 22-6 20-30 26-52 12C70 126 42 98 20 62z"/></svg>
          <div><h1 tabIndex="-1" data-focus>{u.heroTitle}</h1><p>{u.heroText}</p></div>
          <button className="take" onClick={takeCall}><Icon name="phone"/>{u.take}</button></section>
        <section className="pad choose"><h2>{u.or}</h2>
          <ul>{calls.map(c=><li key={c.id}><button className={'card '+c.id} onClick={()=>open(c,false)}>
            <span className="tint" aria-hidden="true"/><span className="type"><Icon name={c.id}/></span>
            <b>{c.title[lang]}</b><span className="level">{u.call.levels[c.level][0]}</span>
            <q>{c.hook[lang]}</q><span className="answer"><Icon name="phone"/>{u.answerThis}</span></button></li>)}</ul></section></>}

      {screen==='intro' && <section className="pad sheet">
        <h1 tabIndex="-1" data-focus>{u.introTitle}</h1>
        <p className="lead"><b>{surprise ? u.surprise[0] : call.title[lang]}</b>{surprise ? u.surprise[1] : call.about[lang]}</p>
        <ul className="points">{u.intro.map(t=><li key={t}><Icon name="check"/><span>{t}</span></li>)}</ul>
        {!surprise && PLAN[call.id] ? <div className="actions"><button className="primary big" onClick={()=>start(true)}><Icon name="mic"/>{u.live.start}</button>
          <button onClick={()=>start(false)}>{u.live.buttons}</button></div>
          : <button className="primary big" onClick={()=>start(false)}>{u.start}</button>}</section>}

      {screen==='call' && live && <LiveCall control={drill} call={call} lang={lang} u={u} name={guest} onAnother={takeCall} onScripted={()=>setLive(false)}/>}
      {screen==='call' && !live && <CallDrill control={drill} call={call} lang={lang} u={u} name={guest} setName={setGuest} onAnother={takeCall}/>}
    </main>
    <dialog ref={dialog} onClose={()=>{resume();drill.current?.release?.()}} aria-labelledby="leave-title" aria-describedby="leave-text">
      <p className="banner">{u.practice}</p>
      <h2 id="leave-title">{u.leaveTitle}</h2><p id="leave-text">{u.leaveText}</p>
      <button className="primary" onClick={()=>dialog.current.close()}>{u.stay}</button>
      {canUndo && <button onClick={()=>{drill.current.back();dialog.current.close()}}>{u.undo}</button>}
      <button className="red" onClick={()=>{goHome();dialog.current.close()}}>{u.leave}</button>
    </dialog>
  </div>
}
