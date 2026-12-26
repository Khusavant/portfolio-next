'use client';
import Image from 'next/image';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowRight,Code2,LoaderCircle,RotateCcw,ExternalLink} from './icons';
import {deployments} from '@/lib/deployments';
export function LiveProjects({projectId,compact=false}:{projectId?:string;compact?:boolean}){
 const list=projectId?deployments.filter(d=>d.id===projectId):deployments;
 const [selected,setSelected]=useState(list[0]?.id||'');const [filter,setFilter]=useState('All');const [active,setActive]=useState(false);const [loading,setLoading]=useState(false);const [slow,setSlow]=useState(false);const [viewport,setViewport]=useState<'desktop'|'mobile'>('desktop');const [revision,setRevision]=useState(0);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const site=list.find(d=>d.id===selected)||list[0];
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 function choose(id:string){setSelected(id);setActive(false);setLoading(false);setSlow(false);if(timer.current)clearTimeout(timer.current)}
 function launch(){setActive(true);setLoading(true);setSlow(false);setRevision(x=>x+1);if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setSlow(true),12000)}
 function loaded(){setLoading(false);if(timer.current)clearTimeout(timer.current)}
 if(!site)return null;
 return <div className={`live-projects ${compact?'live-compact':''}`}>
 {!projectId&&<><div className="deployment-filters" aria-label="Filter live projects">{['All','AI & ML','Full stack','Frontend'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);const first=deployments.find(d=>f==='All'||d.category===f);if(first)choose(first.id)}}>{f}</button>)}<span className="mono">PUBLIC DEPLOYMENTS ↗</span></div><div className="deployment-tabs" aria-label="Choose a deployed project">{list.filter(d=>filter==='All'||d.category===filter).map(d=><button key={d.id} aria-pressed={site.id===d.id} onClick={()=>choose(d.id)}>{d.name}<ArrowUpRight size={13}/></button>)}</div></>}
 <div className="browser-frame"><div className="browser-toolbar"><span className="browser-dots" aria-hidden="true"><i/><i/><i/></span><a href={site.url} target="_blank" rel="noreferrer" className="browser-address">{new URL(site.url).hostname}<ExternalLink size={11}/></a><div className="preview-viewport"><button aria-label="Wide desktop preview" aria-pressed={viewport==='desktop'} onClick={()=>setViewport('desktop')}>Wide</button><button aria-label="Mobile preview" aria-pressed={viewport==='mobile'} onClick={()=>setViewport('mobile')}>Mobile</button></div></div>
 <div className={`live-stage ${viewport==='mobile'?'narrow-preview':''}`}>
 {active?<><iframe key={site.id+'-'+revision} title={`${site.name} live website`} src={site.url} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerPolicy="no-referrer" onLoad={loaded}/>{loading&&<div className="preview-loading" role="status"><LoaderCircle size={19} className="spin"/>Opening the live project…</div>}</>:<><Image src={site.preview} alt={`Actual deployed ${site.name} homepage, captured December 2026`} width={1440} height={960} sizes={compact?'(max-width: 640px) 100vw, 1200px':'(max-width: 640px) 100vw, 1100px'} className="deployment-screenshot"/><div className="preview-cover"><span className="mono">A REAL DEPLOYMENT. YOUR TURN TO EXPLORE.</span><button className="button button-dark" onClick={launch}>Interact with {site.name}<ArrowRight size={16}/></button><span>Loads the live website here</span></div></>}
 </div>
 <div className="browser-footer"><span className="mono">{active?(loading?'CONNECTING':'LIVE WEBSITE'):'DEPLOYMENT SNAPSHOT'}</span><span>{site.category}</span>{active&&<button onClick={launch}><RotateCcw size={12}/> Reload preview</button>}<a href={site.url} target="_blank" rel="noreferrer">Open in a new tab<ArrowUpRight size={13}/></a></div></div>
 <div className="deployment-details"><div><h3>{site.name}</h3><p>{site.description}</p><small>{site.note}</small></div><div><a href={`https://github.com/Khusavant/${site.repo}`} target="_blank" rel="noreferrer"><Code2 size={14}/> Source <ArrowUpRight size={13}/></a>{site.caseStudy&&<Link href={site.caseStudy}>Read the build<ArrowUpRight size={13}/></Link>}</div></div>
 {(slow||active&&!loading)&&<p className="embed-help" role={slow?'status':undefined}>{slow?'Taking longer than expected? Some hosts or browser settings may block embedded views.':'If this embedded view is blank or a feature needs extra permissions,'} <a href={site.url} target="_blank" rel="noreferrer">open the live project in a new tab ↗</a>.</p>}
 {!projectId&&<p className="deployment-external">Also published: <a href="https://kc-import-and-export-private-ltd.vercel.app" target="_blank" rel="noreferrer">KC Import / Export <ArrowUpRight size={12}/></a><span>This site opens separately because its host blocks embedded previews.</span></p>}
 </div>
}
