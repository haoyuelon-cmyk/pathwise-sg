'use client'
import {useState} from 'react'
import {catalog} from './world'
export function Explorer({ask,busy}:any){
 const [term,search]=useState(''),[group,filter]=useState('All')
 const list=catalog.filter(r=>(group==='All'||group===r[0])&&r.join(' ').toLowerCase().includes(term.trim().toLowerCase()))
 return <><input type="search" placeholder="Search careers, degrees or subjects" aria-label="Search careers" value={term} onChange={e=>search(e.target.value)}/><section>{['All',...new Set(catalog.map(r=>r[0]))].map(g=><button aria-pressed={group===g} key={g} onClick={()=>filter(g)}>{g}</button>)}</section><small>{list.length} fields · Select one for a study plan</small><div className="jobs">{list.map(([g,n,d])=><button key={n} disabled={busy} onClick={()=>ask('Explore '+n)}>{n}<small>{n===d?'Singapore pathways':d}</small></button>)}</div>{!list.length&&<button disabled={busy} onClick={()=>ask('How can I become a '+term.slice(0,400)+'?')}>Ask about this career</button>}</>}
