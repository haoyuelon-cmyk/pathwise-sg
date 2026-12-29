let model:any,engine:any
export async function capability(){
 const api=(globalThis as any).LanguageModel
 try{if(api){const status=await api.availability(); if(status==='available')return 'ready';if(status==='downloadable'||status==='downloading')return 'native'}}catch{}
 try{if(await (navigator as any).gpu?.requestAdapter())return 'webgpu'}catch{}
 return 'guides'
}
export async function enable(mode:string,progress:(s:string)=>void){
 const report=(n:number)=>progress('Loading AI · '+Math.round(n*100)+'%')
 if(mode==='webgpu'){
 const runtime='./webllm-0.2.89.js'
 const {CreateMLCEngine}=await import(/* @vite-ignore */ new URL(runtime, document.baseURI).href)
 const adapter=await (navigator as any).gpu.requestAdapter()
 const precision=adapter?.features.has('shader-f16')?'16':'32'
 engine=await CreateMLCEngine('Qwen2.5-1.5B-Instruct-q4f'+precision+'_1-MLC',{initProgressCallback:(r:any)=>report(r.progress)})
 }else model=await (globalThis as any).LanguageModel.create({monitor(m:any){m.addEventListener('downloadprogress',(e:any)=>report(e.loaded))}})
}
export async function generate(q:string,stage:string,last:any,ref:any,partial:(s:string)=>void,signal:AbortSignal){
 if(!model&&!engine)await enable('ready',()=>{})
 const prompt='You are a Singapore education adviser for teenagers. Answer only career and education questions. Prioritise the NEW question, using earlier context only for follow-ups. Answer directly in under 240 words. For new careers explain what the job involves, rank three subjects with reasons, suggest a JC combination, poly route and degree options worldwide. Separate suggestions from entry requirements. Never invent cutoffs, university rankings, links or guaranteed entry. Ask one short question about preferences. No URLs.\nStage: '+stage+'\nEarlier context: '+JSON.stringify(last?{q:last.q,answer:last.answer.slice(0,650),preferences:last.preferences}:null)+'\nReference if relevant: '+(ref.topics.length?ref.answer.slice(0,950):'none')+'\nNEW question: '+q
 if(engine){
 const stop=()=>engine.interruptGenerate()
 signal.addEventListener('abort',stop)
 try{
 const stream=await engine.chat.completions.create({messages:[{role:'user',content:prompt}],temperature:0.35,max_tokens:440,stream:true})
 let output=''
 for await(const chunk of stream){if(signal.aborted)break;output+=chunk.choices[0]?.delta?.content||'';partial(output)}
 return output
 }finally{signal.removeEventListener('abort',stop)}
 }
 const session=await model.clone()
 try{return await session.prompt(prompt,{signal})}finally{session.destroy()}
}
