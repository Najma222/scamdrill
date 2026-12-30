import {Fragment} from 'react'
import {review} from '../lib/score.js'
import Icon from './Icon.jsx'

export const moods=['risky','unsure','safe'], moodIcon={safe:'check',unsure:'eye',risky:'alert'}

// The result of a call. says(turn) gives the caller's words on that turn; before is the score of the last try, or null.
export default function Result({call,lang,u,picks,before,says,onRetry,onAnother}){
  const c=u.call
  const last=picks[picks.length-1], trapped=picks.find(p=>p.trap), how=trapped?'trapped':last.type==='decline'?'decline':last.type==='hangup'?'hangup':'finished'
  const met=how==='decline' ? [] : [...new Set(picks.map(p=>p.turn))]
  const trapTurn=met.find(t=>call.turns[t].stage==='trap'), {score:points,bars,worst,best}=review(call,picks)
  const quote=t=><blockquote>{says(t)}</blockquote>
  const mine=(p,label)=>{ const m=p.unscored ? 'unsure' : moods[p.points]; return <p className={'reply '+m}><Icon name={moodIcon[m]}/><span><b>{label}:</b> {p.type==='decline' ? c.declined : p.type==='hangup' ? c.hungup : p.typed || p.text[lang]}</span></p> }
  const change=before===null ? null : points-before, fill=(t,n)=>t.replace('{n}',n).replace('{p}',before)
  return <div className="outcome"><div className="side">
    <section className="block result"><h1 tabIndex="-1" data-focus>{c.end[how][0]}</h1>
      <div className="ring" role="img" aria-label={u.score+': '+points+'%'}><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle className="fill" cx="60" cy="60" r="52" pathLength="100" strokeDasharray={points+' 100'}/></svg><b aria-hidden="true">{points}%</b></div>
      {change!==null && <p className="change">{change>0 ? fill(c.better,change) : change<0 ? fill(c.lower) : fill(c.same)}</p>}
      <p>{c.end[how][1]}</p></section>
    <div className="pad actions"><button className="primary big" onClick={onRetry}>{c.retry}</button>
      <button onClick={onAnother}>{u.another}</button></div></div>
    <section className="pad learn">
      <h2>{c.barsTitle}</h2>
      <ul className="bars-list">{bars.map(([k,n])=><li key={k} className={n>=70?'safe':n>=40?'unsure':'risky'}><span>{c.bars[k]}</span><b>{n}%</b>
        <span className="track" aria-hidden="true"><span style={{width:n+'%'}}/></span></li>)}</ul>
      {worst && <div className="moment"><h2>{c.worst}</h2>{quote(worst.turn)}{mine(worst,c.you)}
        <p><b>{c.instead}</b> {call.turns[worst.turn].choices.find(x=>x.type==='check').text[lang]}</p></div>}
      {best && <div className="moment"><h2>{c.best}</h2>{best.type!=='decline' && quote(best.turn)}{mine(best,c.you)}</div>}
      <h2>{c.sayTitle}</h2><p className="say">{call.say[lang]}</p>
      <h2>{c.trapTitle}</h2><p>{call.trap[lang]}</p>{trapTurn ? quote(trapTurn) : <p><b>{c.before}</b></p>}
      {met.length>0 && <><h2>{c.timeline}</h2>
        <ol className="timeline">{met.map((t,i)=>{ const {tactic,sign}=call.turns[t], first=met.findIndex(m=>call.turns[m].sign[lang]===sign[lang])===i, replies=picks.filter(p=>p.turn===t)
          return <li key={t}><h3>{c.tactics[tactic]}</h3>{quote(t)}
            {first && <p>{sign[lang]}</p>}
            {replies.map((p,k)=><Fragment key={k}>{mine(p,p.unscored ? c.unscored : c.moods[moods[p.points]])}</Fragment>)}</li> })}</ol></>}
      <p className="help">{u.help}</p></section>
  </div>
}
