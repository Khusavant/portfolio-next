import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {notes} from '@/lib/notes';
import {projects} from '@/lib/projects';
import {ArrowUpRight} from '@/components/icons';
export const dynamicParams = false;
export function generateStaticParams(){return notes.map(n=>({slug:n.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const n=notes.find(n=>n.slug===slug);return {title:n?.title||'Note not found',description:n?.description}}
export default async function Note({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const n=notes.find(n=>n.slug===slug);if(!n)notFound();const p=projects.find(p=>p.slug===n.project)!;return <main id="main" className="note-page section-width"><Link href="/#notes" className="back-link mono">← BACK TO THE NOTEBOOK</Link><article><header><span className="eyebrow">NOTE {n.number} / {n.category}</span><h1>{n.title}</h1><p className="note-deck">{n.description}</p><div className="note-byline mono">KHUSAVANT CHOUDHARY · PROJECT OBSERVATIONS</div></header><div className="note-body">{n.sections.map(s=><section key={s.title}><h2>{s.title}</h2><p>{s.text}</p></section>)}<div className="note-source"><span className="mono">THE BUILD BEHIND THE NOTE</span><Link href={`/projects/${p.slug}`}>{p.title}<ArrowUpRight size={22}/></Link><p>Explore the architecture and public source references.</p></div></div></article></main>}
