import type {MetadataRoute} from 'next';
import {projects} from '@/lib/projects';
import {notes} from '@/lib/notes';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';return [{url:base,priority:1},...projects.map(p=>({url:`${base}/projects/${p.slug}`,priority:0.8})),...notes.map(n=>({url:`${base}/notes/${n.slug}`,priority:0.6})),...['/lab','/lab/interface','/lab/backend','/lab/ai'].map(path=>({url:base+path,priority:0.7})),{url:`${base}/resume`,priority:0.5}]}
