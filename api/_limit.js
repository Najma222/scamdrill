import {createHmac,randomUUID} from 'node:crypto'

// Daily limit for live AI calls, kept in a small Redis store (Upstash) so it holds across every server.
// If the store is missing or slow, the answer is always no: nothing paid runs without being counted.
const SITE=20, EACH=5, DAY_KEPT=172800, CALL_KEPT=2700 // calls a day, calls a day per visitor, seconds
// The most one call can use. size is letters spoken for say, and seconds of recording for listen.
export const CAPS={live:{count:20,size:0},say:{count:10,size:1200},listen:{count:16,size:160}}
// Sarvam's price in hundredths of a paisa, rounded up (Dec 2026, without GST): Rs 3 per 1000 letters, Rs 0.49 a minute.
const COST={live:0,say:30,listen:82}, RUPEE=10000
const BUDGET=60*RUPEE, ONE_CALL=5*RUPEE // the most to spend in a day; a new call needs this much left

// Each script runs in one step inside the store, so two visitors can never both take the last call.
const START=`if tonumber(redis.call('GET',KEYS[1]) or '0')>=tonumber(ARGV[1]) then return 'site' end
if tonumber(redis.call('GET',KEYS[2]) or '0')>=tonumber(ARGV[2]) then return 'you' end
if tonumber(redis.call('GET',KEYS[4]) or '0')+tonumber(ARGV[5])>tonumber(ARGV[6]) then return 'site' end
redis.call('INCR',KEYS[1]) redis.call('EXPIRE',KEYS[1],ARGV[3])
redis.call('INCR',KEYS[2]) redis.call('EXPIRE',KEYS[2],ARGV[3])
redis.call('HSET',KEYS[3],'open','1') redis.call('EXPIRE',KEYS[3],ARGV[4])
return 'ok'`
const USE=`if redis.call('EXISTS',KEYS[1])==0 then return 'gone' end
local n=tonumber(redis.call('HGET',KEYS[1],ARGV[1]) or '0')+1
local s=tonumber(redis.call('HGET',KEYS[1],ARGV[1]..':size') or '0')+tonumber(ARGV[2])
if n>tonumber(ARGV[3]) or s>tonumber(ARGV[4]) then return 'full' end
local cost=tonumber(ARGV[5])
if cost>0 then
  if tonumber(redis.call('GET',KEYS[2]) or '0')+cost>tonumber(ARGV[6]) then return 'full' end
  redis.call('INCRBY',KEYS[2],ARGV[5]) redis.call('EXPIRE',KEYS[2],ARGV[7])
end
redis.call('HSET',KEYS[1],ARGV[1],n,ARGV[1]..':size',s)
return 'ok'`

async function run(script,keys,args){
  const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL, token=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN
  try{
    if(!url || !token) throw new Error('the store is not set up')
    const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',script,String(keys.length),...keys,...args.map(String)]),signal:AbortSignal.timeout(1500)})
    if(!r.ok) throw new Error(`status ${r.status}`)
    return (await r.json()).result||'down'
  }catch(e){ console.error(`Call limit: ${e.message}`); return 'down' }
}

const spent=day=>`scamdrill:${day}:spent`
const today=()=>new Date(Date.now()+5.5*3600000).toISOString().slice(0,10) // the date in India
// The visitor's address is scrambled with a secret and the date, so the store never holds the address itself.
const visitor=(req,day)=>createHmac('sha256',process.env.SARVAM_API_KEY||process.env.GEMINI_API_KEY||'none')
  .update(day+'|'+(req.headers['x-real-ip']||String(req.headers['x-forwarded-for']||'').split(',')[0].trim()||'local')).digest('hex').slice(0,24)

// Counts a new call. Gives {pass}, or {why}: 'site', 'you' or 'down'.
export async function startCall(req){
  const day=today(), pass=randomUUID(), got=await run(START,[`scamdrill:${day}`,`scamdrill:${day}:${visitor(req,day)}`,`scamdrill:call:${pass}`,spent(day)],[SITE,EACH,DAY_KEPT,CALL_KEPT,ONE_CALL,BUDGET])
  return got==='ok' ? {pass} : {why:got==='site'||got==='you' ? got : 'down'}
}
// Every AI, voice and listening request spends from its own call. Gives 0 when allowed, or the status to answer with.
export async function refuse(pass,kind,size=0){
  if(typeof pass!=='string' || !/^[0-9a-f-]{36}$/.test(pass)) return 403
  const cap=CAPS[kind], n=Math.ceil(size), got=await run(USE,[`scamdrill:call:${pass}`,spent(today())],[kind,n,cap.count,cap.size,n*COST[kind],BUDGET,DAY_KEPT])
  return {ok:0,gone:403,full:429}[got] ?? 503
}
