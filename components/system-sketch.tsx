'use client';
import { useState } from 'react';
import { ArrowRight, Mic, Braces, Cpu, Check, Workflow } from './icons';
const stages = [
  { title: 'A little curiosity', file: '01 / INPUT', label: 'voice or a question', icon: Mic, text: 'Start with a real request. In my voice assistant, a wake word opens the door to speech recognition.' },
  { title: 'Make sense of it', file: '02 / REASON', label: 'context → intent', icon: Cpu, text: 'Give the model context and a clear job. Separate a conversational answer from a proposed tool call.' },
  { title: 'Build the connection', file: '03 / CONNECT', label: 'tools + shared memory', icon: Braces, text: 'Connect reasoning to useful tools, a database, or an interface. This is where the full stack comes in.' },
  { title: 'Something useful', file: '04 / OUTPUT', label: 'an action, with care', icon: Check, text: 'Make the result understandable. Ask for confirmation when needed, and give errors a recovery path.' },
];
export function SystemSketch() {
 const [active,setActive] = useState(1); const s=stages[active];
 return <div className="sketch-wrap"><span className="hand-note sketch-note">a peek inside my head</span><div className="sketch-paper">
  <div className="paper-top"><span><span className="tiny-square"/> HOW I THINK ABOUT BUILDING</span><Workflow size={16}/></div>
  <div className="sketch-canvas"><span className="sketch-plus plus-one" aria-hidden="true">+</span><span className="sketch-plus plus-two" aria-hidden="true">+</span>
   <div className="flow-path" aria-hidden="true"><svg viewBox="0 0 400 210"><path d="M90 55H310V155H90Z"/><path d="M200 55V155"/></svg></div>
   {stages.map((stage,i)=><button key={stage.file} onClick={()=>setActive(i)} className={`sketch-node node-${i} ${active===i?'selected':''}`} aria-pressed={active===i}><stage.icon size={20}/><span>{stage.file.split(' / ')[1]}</span>{active===i&&<span className="node-dot"/>}</button>)}
   <div className="sketch-center" aria-hidden="true"><span>k.</span></div>
  </div>
  <div className="sketch-caption" aria-live="polite"><span className="mono">{s.file}</span><h3>{s.title}<span>↗</span></h3><p>{s.text}</p></div>
  <div className="paper-bottom"><span><span className="status-dot"/> A SMALL SYSTEM, MANY POSSIBILITIES</span><span>↖ CLICK A NODE</span></div>
 </div><div className="sketch-tape" aria-hidden="true"/><div className="sketch-under"><span className="mono">FIG. 01 — FROM IDEA TO SOMETHING REAL</span><ArrowRight size={15}/></div></div>;
}
