// Records one spoken reply. Listening starts when asked, ends after a short silence, and the microphone is released each time.
const RATE=16000, SILENCE=1300, WAIT=9000, LONGEST=20000 // milliseconds; the pause allows for slow speakers
const Context=window.AudioContext||window.webkitAudioContext
let context=null

export const canListen=()=>!!(Context && navigator.mediaDevices?.getUserMedia)
// Call inside a tap: phones only start an audio context from one.
export function wake(){ context??=new Context(); context.resume?.().catch(()=>{}) }
const open=()=>navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})
export async function allow(){ (await open()).getTracks().forEach(t=>t.stop()) }

function wav(chunks,from){
  const total=chunks.reduce((n,c)=>n+c.length,0), all=new Float32Array(total); let at=0
  for(const c of chunks){ all.set(c,at); at+=c.length }
  const step=from/RATE, n=Math.floor(total/step), out=new DataView(new ArrayBuffer(44+n*2)), word=(o,s)=>[...s].forEach((x,i)=>out.setUint8(o+i,x.charCodeAt(0)))
  word(0,'RIFF'); out.setUint32(4,36+n*2,true); word(8,'WAVEfmt '); out.setUint32(16,16,true); out.setUint16(20,1,true); out.setUint16(22,1,true)
  out.setUint32(24,RATE,true); out.setUint32(28,RATE*2,true); out.setUint16(32,2,true); out.setUint16(34,16,true); word(36,'data'); out.setUint32(40,n*2,true)
  for(let i=0;i<n;i++){ // average the samples each new one covers
    const a=Math.floor(i*step), b=Math.max(a+1,Math.min(total,Math.floor((i+1)*step))); let s=0
    for(let k=a;k<b;k++) s+=all[k]
    out.setInt16(44+i*2,Math.max(-1,Math.min(1,s/(b-a)))*32767,true) }
  const bytes=new Uint8Array(out.buffer); let text=''
  for(let i=0;i<bytes.length;i+=32768) text+=String.fromCharCode(...bytes.subarray(i,i+32768))
  return btoa(text)
}

// done gives {audio} (a WAV in base64), or {why}: 'silence', 'mic' or 'cancelled'.
export function listen({onLevel,onVoice}){
  let stream=null, node=null, source=null, over=false, finish
  const done=new Promise(r=>finish=r), chunks=[]
  const end=result=>{ if(over) return; over=true; clearTimeout(limit); if(node) node.onaudioprocess=null; source?.disconnect(); node?.disconnect(); stream?.getTracks().forEach(t=>t.stop()); finish(result) }
  let time=0, quiet=0, loud=0, heard=false, floor=0, peak=0, blocks=0
  const give=()=>end(heard ? {audio:wav(chunks,context.sampleRate)} : {why:'silence'})
  let limit=setTimeout(()=>end({why:'mic'}),15000) // no sound data at all
  open().then(async s=>{
    stream=s
    if(over) return s.getTracks().forEach(t=>t.stop())
    wake(); await context.resume?.()
    if(over) return
    s.getTracks()[0].onended=()=>end({why:'mic'})
    source=context.createMediaStreamSource(s); node=context.createScriptProcessor(4096,1,1)
    node.onaudioprocess=e=>{
      const data=e.inputBuffer.getChannelData(0), ms=data.length/context.sampleRate*1000
      let sum=0; for(const x of data) sum+=x*x
      const level=Math.sqrt(sum/data.length)
      clearTimeout(limit); limit=setTimeout(()=>end({why:'mic'}),4000)
      time+=ms; chunks.push(new Float32Array(data)); onLevel?.(Math.min(1,level*8))
      // Phones turn up the background noise, so speech is judged against the quietest and loudest sound so far.
      // The first moments set the noise level; after that it drops quickly, and rises slowly until someone speaks.
      floor=blocks++<3 ? Math.min(0.03,blocks===1 ? level : Math.min(floor,level)) : level<floor ? floor*0.3+level*0.7 : heard ? floor : Math.min(0.05,floor*1.02+0.00005)
      peak=Math.max(level,peak*0.985)
      const speech=blocks>3 && level>Math.max(0.012,floor*1.9,heard ? peak*0.2 : 0)
      if(speech){ loud+=ms; quiet=0 } else { quiet+=ms; if(quiet>300 && !heard) loud=0 }
      if(!heard && loud>180){ heard=true; onVoice?.() }
      if(!heard && chunks.length>8) chunks.shift() // keep only the moment before speech
      if((heard && quiet>SILENCE) || (!heard && time>WAIT) || time>LONGEST) give()
    }
    source.connect(node); node.connect(context.destination)
  }).catch(()=>end({why:'mic'}))
  return {done,stop:give,cancel:()=>end({why:'cancelled'})}
}
