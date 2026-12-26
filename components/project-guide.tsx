'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, LoaderCircle, RotateCcw, Send, Sparkles, X } from './icons';
import type { GuideAnswer } from '@/lib/guide';
type Exchange={question:string;result:GuideAnswer};
export function ProjectGuide() {
 const dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null),bottom=useRef<HTMLDivElement>(null),abort=useRef<AbortController|null>(null);
 const [question,setQuestion]=useState(''),[messages,setMessages]=useState<Exchange[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState('');
 useEffect(()=>{const show=()=>{if(!dialog.current?.open) dialog.current?.showModal();input.current?.focus();};window.addEventListener('open-project-guide',show);return()=>{window.removeEventListener('open-project-guide',show);abort.current?.abort();}},[]);
 useEffect(()=>{bottom.current?.scrollIntoView({block:'nearest'});},[messages,busy,error]);
 useEffect(()=>{const el=dialog.current;const unlock=()=>{document.body.style.overflow='';};const obs=new MutationObserver(()=>{document.body.style.overflow=el?.open?'hidden':'';});if(el)obs.observe(el,{attributes:true,attributeFilter:['open']});return()=>{obs.disconnect();unlock();}},[]);
 async function ask(value:string) {
  if(busy||value.trim().length<2)return; const q=value.trim();setQuestion(q);setBusy(true);setError('');
  const controller=new AbortController();abort.current=controller;
  try {const response=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q}),signal:controller.signal});const data=await response.json();if(!response.ok)throw new Error(data.error||'The guide could not answer. Please try again.');setMessages(old=>[...old.slice(-7),{question:q,result:data}]);setQuestion('');}
  catch(e){if(!(e instanceof Error && e.name==='AbortError'))setError(e instanceof Error?e.message:'Connection lost. Please try again.');}
  finally{setBusy(false);input.current?.focus();}
 }
 function close(){abort.current?.abort();dialog.current?.close();}
 return <dialog ref={dialog} className="guide-dialog" aria-labelledby="guide-title" onClick={e=>{if(e.target===e.currentTarget)close();}} onCancel={()=>abort.current?.abort()}>
  <div className="guide-shell"><div className="guide-header"><span className="guide-avatar"><Sparkles size={22}/></span><div><h2 id="guide-title">A guide to my work<span>.</span></h2><p>Project answers, with somewhere to look closer.</p></div><button className="icon-button" aria-label="Close project guide" onClick={close}><X size={22}/></button></div>
   <div className="guide-conversation"><div className="guide-intro"><BookOpen size={23}/><h3>What are you curious about?</h3><p>Explore my agents, architecture, and contributions. Answers link back to the projects.</p><span className="guide-disclosure">Curated answers by default. LLM answers are labeled when enabled.</span></div>
   {messages.length===0&&<div className="guide-suggestions">{['How does Agentic AI route tools?','What is my role in Neural Nexus?','How does StudentOS share memory?'].map(q=><button disabled={busy} key={q} onClick={()=>ask(q)}>{q}<ArrowUpRight size={16}/></button>)}</div>}
   {messages.map((m,i)=><div className="guide-exchange" key={i}><p className="guide-question">{m.question}</p><div className="guide-answer"><span className="mono"><Sparkles size={12}/>{m.result.mode==='llm'?'LLM ANSWER · GROQ':'CURATED PROJECT ANSWER'}</span><p>{m.result.answer}</p>{m.result.notice&&<small>{m.result.notice}</small>}<div className="guide-sources">{m.result.sources.map(s=><Link href={s.href} key={s.href} onClick={close}>{s.title}<ArrowUpRight size={13}/></Link>)}</div></div></div>)}
   {busy&&<p className="guide-loading" role="status"><LoaderCircle size={16} className="spin"/> Looking through the project notes…</p>}{error&&<div className="guide-error" role="alert">{error}<button onClick={()=>ask(question)}><RotateCcw size={14}/> Retry</button></div>}<div ref={bottom}/></div>
   <form className="guide-form" onSubmit={e=>{e.preventDefault();void ask(question);}}><label className="sr-only" htmlFor="guide-question">Your question about Khusavant’s work</label><input ref={input} id="guide-question" value={question} onChange={e=>setQuestion(e.target.value)} maxLength={600} placeholder="Ask about a project…" autoComplete="off" disabled={busy}/><button className="send-button" type="submit" disabled={busy||question.trim().length<2} aria-label="Send question">{busy?<LoaderCircle size={18} className="spin"/>:<Send size={18}/>}</button></form><p className="guide-privacy">Questions stay in this session. When AI is enabled, questions are sent to Groq.</p>
  </div>
 </dialog>;
}
