// Shared by the server functions. Files starting with _ are not public addresses.
// Google is sometimes busy or slow. If a model fails, or is quiet for `patience`, also ask the next one. First good answer wins.
const BACKUPS=['gemini-3.5-flash-lite','gemini-3.1-flash-lite']
async function askModel(model,body,check,signal){
  const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',signal,
    headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},body})
  if(!r.ok) throw new Error(`status ${r.status}`)
  const out=JSON.parse((await r.json()).candidates[0].content.parts[0].text)
  if(!check(out)) throw new Error('bad answer')
  return out
}
export async function ask({system,text,format,check,name,patience=2500,limit=11000}){
  if(!process.env.GEMINI_API_KEY){ console.error(`${name}, GEMINI_API_KEY is not set`); throw new Error('no key') }
  const body=JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:'user',parts:[{text}]}],generationConfig:{responseMimeType:'application/json',responseSchema:format}})
  const models=[...new Set([process.env.GEMINI_MODEL,...BACKUPS].filter(Boolean))], stop=new AbortController()
  const timer=setTimeout(()=>stop.abort(),limit), tries=[]
  let failed=Promise.resolve()
  for(const [i,model] of models.entries()){
    const before=failed, wait=i && new Promise(r=>setTimeout(r,patience*i))
    const run=Promise.race([before,wait||before]).then(()=>askModel(model,body,check,stop.signal))
      .catch(e=>{ if(e.name!=='AbortError') console.error(`${name}, ${model}: ${e.message}`); throw e })
    failed=new Promise(r=>run.catch(r))
    tries.push(run)
  }
  try{ return await Promise.any(tries) }
  catch(e){ console.error(`${name}, no model answered`); throw e }
  finally{ clearTimeout(timer); stop.abort() }
}
