'use client'
import {explain} from './explain'
import {focusOf} from './instant'
import {Explorer} from './explorer'
import {reference,catalog} from './world'
import {capability,enable,generate} from './local'
import {Plan} from './plan'
import {useState,useRef,useEffect} from 'react'
import {Bookmark,BookOpen,Stethoscope,CodeXml,Scale,Compass,GraduationCap,ChevronDown,Send,ThumbsUp,ThumbsDown,X,Plus,Copy,Check,LoaderCircle} from 'lucide-react'
const ideas=[
 [Stethoscope,'What subjects do I need to become a doctor?','#087c71','#d9f7ed'],
 [CodeXml,'Which universities are best for computer science?','#305cd7','#e2edff'],
 [Scale,'Should I choose JC or poly if I want to study law?','#8251c9','#f0e6ff'],
 [Compass,'I’m unsure what to study. Can you help me decide?','#c57117','#ffefcf']
] as const
function format(s:string){return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^)]+\))/g).map((a,i)=>{const m=a.match(/^\[(.+)\]\((https:\/\/.+)\)$/);return m?<a key={i} href={m[2]} target="_blank" rel="noreferrer">{m[1]}</a>:a.startsWith('**')?<strong key={i}>{a.slice(2,-2)}</strong>:a.replace(/^#+ /gm,'')})}
export default function Home(){
 const [stage,set]=useState('Secondary'),[q,type]=useState(''),[busy,wait]=useState(false),[history,show]=useState<any[]>([]),[saved,save]=useState<any[]>([]),[panel,open]=useState(''),[err,error]=useState(''),[copied,copy]=useState(false)
 const [draft,write]=useState(''),controller=useRef<AbortController|null>(null)
 const visitor=useRef(''),box=useRef<HTMLTextAreaElement>(null)
 async function post(body:any){const r=await fetch('https://pathwise-sg.comfypretzel256.chatgpt.site/api',{credentials:'omit',referrerPolicy:'no-referrer',method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitor:visitor.current,stage,...body})});return r.json()}
 useEffect(()=>{visitor.current=crypto.randomUUID();try{visitor.current=localStorage.pathwiseVisitor||visitor.current;localStorage.pathwiseVisitor=visitor.current;save(JSON.parse(localStorage.pathwisePlans||'[]'))}catch{}post({kind:'visit'}).catch(()=>{})},[])
 const [mode,modeSet]=useState('checking'),[progress,report]=useState(''),[active,activate]=useState(false)
 useEffect(()=>{capability().then(m=>{modeSet(m);activate(false)})},[])
 async function setup(){
 report('Preparing model…')
 try{await enable(mode,report);modeSet('ready');activate(true);open('')}
 catch{modeSet(mode==='native'&&(navigator as any).gpu?'webgpu':'guides');activate(false);error('The model could not load here. Career guides are still available.');open('')}
 finally{report('')}
 }
 const [online,connect]=useState(false),[review,reviewSet]=useState<any>(null),[text,edit]=useState('')
 const [retryAt,setRetry]=useState(0),[now,tick]=useState(0)
 const remaining=Math.max(0,Math.ceil((retryAt-now)/1000))
 useEffect(()=>{if(!retryAt)return;const timer=setInterval(()=>{tick(Date.now());if(Date.now()>=retryAt)clearInterval(timer)},1000);return()=>clearInterval(timer)},[retryAt])
 async function expand(a:any,question?:string,logged?:Promise<any>){
 const change=(patch:any)=>show(items=>items.map(x=>x.id===a.id?{...x,...patch}:x))
 change({loading:true,unavailable:false,draftQuestion:question||''})
 try{
 const d=await explain(a.stage,a.topics[0],focusOf(question||a.q),question)
 if(!d.answer)throw Error()
 if(!d.cached){tick(Date.now());setRetry(Date.now()+46000)}
 change({loading:false,extra:d.answer,cached:d.cached,custom:!!question})
 await logged; post({kind:'upgrade',id:a.id}).catch(()=>{})
  }catch{tick(Date.now());setRetry(Date.now()+60000);change({loading:false,unavailable:true})}
 }
 async function ask(question=q,parent?:any){
 if(!question.trim()||busy)return
 const control=new AbortController();controller.current=control;write('');wait(true);type(question);error('')
 const last=parent||history.at(-1)
 try{
 const data:any={...reference(question,stage,last),id:crypto.randomUUID()}
 if(active){
 try{const answer=await generate(question,stage,last,data,write,control.signal);if(control.signal.aborted)return;if(!answer?.trim())throw Error();data.answer='**On-device AI**'+String.fromCharCode(10,10)+answer;data.live=true}
 catch{if(control.signal.aborted)return;activate(false);error('On-device AI couldn’t finish. Showing the career guide instead.')}
 }
 const logged=post({kind:data.live?'answered':'guide',topic:data.topics[0],id:data.id}).catch(()=>{})
 const keep=last?.preferences&&data.topics?.includes(last.field||last.topics?.[0])
 const prefs=keep?{preferences:last.preferences,interest:last.interest,route:last.route,field:last.field}:{}
 show([...(parent?history.slice(0,history.indexOf(parent)+1):history),{q:question,stage,...data,...prefs}]);type('')
 if(online&&!data.live&&data.topics.length&&remaining>0)show(items=>items.map(x=>x.id===data.id?{...x,unavailable:true}:x))
 else if(online&&!data.live&&data.topics.length)void expand({...data,q:question,stage},undefined,logged)
 setTimeout(()=>document.getElementById(data.id)?.scrollIntoView({behavior:'smooth'}),100)
 }catch(e:any){error(e.message)}finally{write('');wait(false);controller.current=null}}
 function personalise(a:any,patch:any){
 const changed={...a,...patch}
 show(prev=>prev.map(x=>x.id===a.id?changed:x))
 if(saved.some(x=>x.id===a.id)){
 const list=saved.map(x=>x.id===a.id?changed:x)
 try{localStorage.pathwisePlans=JSON.stringify(list);save(list)}catch{error('Could not save changes on this browser.')}
 }
 }
 function toggle(a:any){const list=saved.some(x=>x.id===a.id)?saved.filter(x=>x.id!==a.id):[a,...saved];try{localStorage.pathwisePlans=JSON.stringify(list);save(list)}catch{error('Allow browser storage to save answers.')}}
 return <><header><a className="brand" href="./"><img src="./favicon.svg" width="37" alt=""/>Pathwise</a><nav><button onClick={()=>open('Guide')}><BookOpen/>Guide</button><button className="outline" onClick={()=>open('Saved answers')}><Bookmark/>Saved {saved.length||''}</button></nav></header>
 <main className={history.length?'chat':''}>
 {!history.length?<><div className="intro"><h1>Where will you <em>go?</em></h1><p>Explore subjects, courses and careers with your Singapore AI adviser.</p></div></>:<button className="outline" disabled={busy} onClick={()=>{show([]);error('');type('')}}><Plus/>New question</button>}
 {history.map(a=><article id={a.id} key={a.id}><h2>{a.q}</h2><div className="answer">{format(a.answer)}</div>
 {a.extra&&<div className="extra"><strong>{a.cached?'Saved AI explanation':a.custom?'AI response to your question':'AI explanation'} · Pollinations</strong><div className="answer">{a.extra.replace(/\*\*/g,'').replace(/^#+ /gm,'')}</div></div>}
 {a.loading?<p role="status">Adding an AI explanation… You can read the guide now.</p>:!a.live&&online&&<>{a.unavailable&&<p role="status">Free AI is busy or unavailable. Shared networks can reach the free limit. Try again in a minute.</p>}<section>{a.unavailable&&!a.draftQuestion&&a.topics.length>0&&<button disabled={remaining>0} className="outline" onClick={()=>expand(a)}>{remaining?'Retry in '+remaining+'s':'Retry AI'}</button>}<button className="outline" onClick={()=>{reviewSet(a);edit(a.draftQuestion||a.q);open('Review your question')}}>{a.draftQuestion&&a.unavailable?'Review and retry':'Ask AI my exact question'}</button></section></>}
 {a===history.at(-1)&&a.prompt&&<aside><strong>{a.prompt.question}</strong><section>{a.prompt.choices.map((c:string)=><button key={c} disabled={busy} onClick={()=>{ask(a.prompt.question+' — '+c,a)}}>{c}</button>)}</section></aside>} {a.world&&!a.live?<aside><strong>What would you like to compare?</strong><section>{['Subject','Degree'].map(k=><button key={k} disabled={busy} onClick={()=>ask(k+' options for '+a.topics[0])}>{k}</button>)}</section></aside>:<Plan a={a} update={(patch:any)=>personalise(a,patch)} ask={ask} busy={busy}/>}{a.links.length>0&&<details><summary>Optional sources</summary><section>{a.links.map((u:string,i:number)=><a key={i} href={u} target="_blank" rel="noreferrer">{i+1}. {new URL(u).hostname}</a>)}</section></details>}<section><button onClick={()=>toggle(a)}><Bookmark fill={saved.some(x=>x.id===a.id)?'currentColor':'none'}/>{saved.some(x=>x.id===a.id)?'Saved':'Save'}</button>{[1,-1].map(v=><button key={v} aria-label={v===1?'Helpful':'Unhelpful'} aria-pressed={a.rating===v} onClick={async()=>{if((await post({kind:'vote',rating:v,id:a.id})).ok)show(history.map(x=>x===a?{...a,rating:v}:x))}}>{v===1?<ThumbsUp/>:<ThumbsDown/>}</button>)}</section><small>Requirements vary by intake. AI can make mistakes.</small></article>)}
 <div className="tools"><button onClick={()=>open('Explore careers')}><Compass/>Explore {catalog.length} fields</button><button disabled={busy} onClick={()=>open('AI options')}>{progress||(active?'On-device AI on':online?'Free AI on':'Enable free AI')}</button></div>
 {busy&&active&&<article><button className="outline" onClick={()=>{controller.current?.abort();write('Stopping…')}}>Stop answer</button><div className="answer">{draft||'Preparing your personalised answer…'}</div></article>}
 <div className="prompt"><textarea ref={box} aria-label="Ask Pathwise" maxLength={600} disabled={busy} value={q} onChange={e=>type(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();ask()}}} placeholder={history.length?'Ask a follow-up…':'I want to be a pilot. What subjects should I take?'}/>
 <section><label><GraduationCap/><select aria-label="Current school stage" disabled={busy} value={stage} onChange={e=>set(e.target.value)}>{['Secondary','JC / MI','Polytechnic','Other'].map(s=><option key={s}>{s}</option>)}</select><ChevronDown/></label><button className="send" disabled={busy} onClick={()=>q.trim()?ask():box.current?.focus()}>{busy?<><LoaderCircle className="spin"/>Thinking…</>:<>Ask Pathwise<Send/></>}</button></section></div>
 {err&&<article role="alert">{err}</article>}
 {!history.length&&<><h3>Try asking</h3><div className="ideas">{ideas.map(([Icon,s,c,b])=><button key={s} disabled={busy} onClick={()=>ask(s)}><span style={{color:c,background:b}}><Icon/></span>{s}</button>)}</div></>}
 <footer>Guides work instantly. Free AI is optional. <button onClick={()=>open('Guide')}>Learn more</button></footer>
 </main>
 {panel&&<div className="shade" onClick={()=>open('')}><article role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><button className="close" aria-label="Close" onClick={()=>open('')}><X/></button><h2>{panel}</h2>
 {panel==='Explore careers'?<Explorer busy={busy} ask={(s:string)=>{open('');ask(s)}}/>:panel==='Review your question'?<><p>This sends your edited question, field, stage and focus to Pollinations and its model providers. Remove names, contact details, school names and other personal information. <a href="https://pollinations.ai/privacy" target="_blank" rel="noreferrer">Privacy policy</a></p><textarea aria-label="Question to share" maxLength={600} value={text} onChange={e=>edit(e.target.value)}/><button className="send" disabled={remaining>0||!text.trim()||/@|\d{7}/.test(text)} onClick={()=>{open('');expand(review,text)}}>{remaining?'Ready in '+remaining+'s':'Send to free AI'}</button></>:panel==='AI options'?<>
 <p>Your browser connects directly to Pollinations. Pollinations can see your IP address. It and its model providers receive the career category, school stage and focus for recognised questions during this visit. Avoid personal details. Your exact wording requires separate approval. <a href="https://pollinations.ai/privacy" target="_blank" rel="noreferrer">Privacy policy</a></p><p>General AI explanations may be reused on this device for seven days. Free access has shared network limits.</p>
 <button className="send" onClick={()=>{connect(!online);activate(false);open('')}}>{online?'Use guides only':'Enable free AI'}</button>
 <details><summary>Optional on-device model</summary>
 <p>Ask about any career, including fields outside the list. Your device generates answers locally. It cannot verify current admissions rules or browse the web.</p>
 {mode==='guides'?<p>This browser could not load a compatible model. Try recent desktop Chrome with hardware acceleration and WebGPU. You can still explore all {catalog.length} guides here.</p>:mode==='ready'?<button className="send" onClick={()=>{activate(!active);open('')}}>{active?'Switch to guides':'Use on-device AI'}</button>:<><p>{mode==='webgpu'?'Download Qwen 2.5 1.5B via WebLLM from Hugging Face. Allow roughly 1–2 GB of data and a compatible GPU.':'The browser may need to download several GB for its built-in model.'} Use Wi-Fi. Files may be cached for future visits.</p><button className="send" disabled={!!progress||mode==='checking'} onClick={setup}>{progress||'Download and enable'}</button></>}</details></>:panel==='Guide'?<><p>Choose your current stage and describe a career, subject or course you like. Include your intake year if you know it.</p><p>Ask for a JC subject combination, a poly diploma shortlist or a comparison of local universities. Rankings reflect your goals and programme fit. They’re suggestions, not official league tables.</p><p>Confirm eligibility with <a href="https://www.moe.gov.sg/post-secondary">MOE</a> and each institution before applying.</p><p>Instant guides run in your browser. Pollinations receives your career field, school stage and focus for an AI explanation. You can disable this in AI options. Optional on-device models use data and storage. Avoid names, contact details and IDs. Our analytics record a random browser ID, day, stage, broad topic and feedback. Saved answers stay in this browser. Remove them on shared devices.</p><button className="outline" onClick={async()=>{await navigator.clipboard.writeText(new URL('./',location.href).href);copy(true)}}>{copied?<Check/>:<Copy/>}{copied?'Link copied':'Copy site link'}</button></>:<>{!saved.length&&<p>Use Save under an answer to keep it on this device.</p>}{saved.map(a=><section key={a.id}><button disabled={busy} onClick={()=>{show([a]);type('');open('')}}>{a.q}</button><button onClick={()=>toggle(a)}>Remove</button></section>)}</>}</article></div>}</>}
