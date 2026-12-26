'use client';
import { useState } from 'react';
import { ArrowRight } from './icons';
import type { Project } from '@/lib/projects';
export function ArchitectureExplorer({ steps }: { steps: Project['steps'] }) {
 const [active,setActive]=useState(0);
 return <div className="architecture-explorer"><div className="explorer-steps" aria-label="Architecture stages">{steps.map((s,i)=><div className="explorer-stage" key={s.label}><button aria-pressed={active===i} onClick={()=>setActive(i)}><span className="mono">0{i+1}</span><strong>{s.label}</strong><span>{s.tech}</span></button>{i<steps.length-1&&<ArrowRight size={18} aria-hidden="true"/>}</div>)}</div><div className="explorer-detail" aria-live="polite"><span className="mono">0{active+1} / {steps[active].tech}</span><h3>{steps[active].label}</h3><p>{steps[active].detail}</p></div></div>;
}
