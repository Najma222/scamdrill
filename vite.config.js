import fs from 'node:fs'
import {defineConfig,loadEnv} from 'vite'
import react from '@vitejs/plugin-react'

// Runs api/chat.js during npm run dev and npm run preview, as Vercel does online. Keys stay on the server.
function localApi(){
  const add=server=>{
    const env=loadEnv(server.config.mode,server.config.root,'')
    for(const k of ['GEMINI_API_KEY','GEMINI_MODEL']) process.env[k]??=env[k]??''
    server.middlewares.use('/api/chat',async(req,res)=>{
      let text=''
      for await(const part of req){ text+=part; if(text.length>5000){ res.statusCode=413; return res.end() } }
      try{ req.body=JSON.parse(text||'{}') }catch{ res.statusCode=400; return res.end() }
      res.status=code=>{res.statusCode=code;return res}
      res.json=data=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data))}
      const {default:handler}=await import('./api/chat.js')
      await handler(req,res)
    })
  }
  return {name:'local-api',configureServer:add,configurePreviewServer:add}
}
export default defineConfig({plugins:[react(),localApi()],
  define:{__RECORDINGS__:JSON.stringify(fs.readdirSync('public/audio').filter(f=>f.endsWith('.mp3')))}})
