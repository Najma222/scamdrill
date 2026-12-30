// Asks for one live AI call from today's limit. The pass it gives is needed by live.js, say.js and listen.js.
import {tooMany} from './_guard.js'
import {startCall} from './_limit.js'
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end()
  if(tooMany(req,'start',20)) return res.status(429).json({why:'you'})
  const got=await startCall(req)
  res.status(got.pass ? 200 : got.why==='down' ? 503 : 429).json(got)
}
