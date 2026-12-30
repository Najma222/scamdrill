// Original illustrations, one per drill. No real logos or seals.
const art={
 ration:<>
  <path className="sack" d="M20 34c-8 14-10 32-6 48a6 6 0 006 5h36a6 6 0 006-5c4-16 2-34-6-48z"/><path className="sack" d="M22 34l-5-14 11 5 10-7 10 7 11-5-5 14z"/>
  <path className="line" d="M20 34h36"/><path className="grain" d="M38 78V52M38 60c-8 0-9-6-9-8 6 0 9 3 9 8zM38 60c8 0 9-6 9-8-6 0-9 3-9 8zM38 71c-8 0-9-6-9-8 6 0 9 3 9 8zM38 71c8 0 9-6 9-8-6 0-9 3-9 8z"/>
  <rect className="phone" x="70" y="16" width="38" height="66" rx="7"/><rect className="screen" x="75" y="23" width="28" height="52" rx="3"/>
  <circle className="tint" cx="89" cy="37" r="8"/><circle className="bad" cx="82.500" cy="63" r="5"/><circle className="good" cx="95.500" cy="63" r="5"/></>,
 police:<>
  <path className="line" d="M24 34a22 22 0 000 28M96 34a22 22 0 010 28M15 27a34 34 0 000 42M105 27a34 34 0 010 42"/>
  <rect className="phone" x="36" y="8" width="48" height="80" rx="8"/><rect className="screen" x="41" y="16" width="38" height="64" rx="3"/>
  <circle className="tint" cx="60" cy="34" r="10"/><path className="tint" d="M46 57a14 11 0 0128 0z"/>
  <circle className="bad" cx="51" cy="69" r="6"/><circle className="good" cx="69" cy="69" r="6"/></>,
 kyc:<>
  <rect className="phone" x="36" y="8" width="48" height="80" rx="8"/><rect className="screen" x="41" y="16" width="38" height="64" rx="3"/>
  <path className="bubble" d="M20 24h54a6 6 0 016 6v26a6 6 0 01-6 6H36l-10 9v-9h-6a6 6 0 01-6-6V30a6 6 0 016-6z"/>
  <path className="line" d="M24 35h44M24 43h32"/><path className="link" d="M24 52h26"/>
  <circle className="bad" cx="80" cy="26" r="11"/><path className="mark" d="M80 20v7M80 31.500v.1"/></>,
 upi:<>
  <rect className="phone" x="36" y="8" width="48" height="80" rx="8"/><rect className="screen" x="41" y="16" width="38" height="64" rx="3"/>
  <circle className="tint" cx="60" cy="37" r="15"/><path className="rupee" d="M54 30h12M54 35h12M57 30c9 0 9 10 0 10h-3l9 7"/>
  <rect className="bad" x="45" y="62" width="13" height="10" rx="3"/><rect className="good" x="62" y="62" width="13" height="10" rx="3"/>
  <path className="line" d="M110 37H92M98 30l-7 7 7 7"/></>}
export default function DrillArt({id}){
  return <svg className="art" viewBox="0 0 120 96" aria-hidden="true" focusable="false">{art[id]}</svg>
}
