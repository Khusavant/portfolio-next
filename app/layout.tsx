import {MascotCompanion} from '@/components/mascot-companion';
import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ProjectGuide } from '@/components/project-guide';
import './globals.css';
import './lab.css';
const site=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';
export const metadata: Metadata={metadataBase:new URL(site),title:{default:'Khusavant Choudhary — AI, with a human in mind.',template:'%s — Khusavant Choudhary'},description:'BTech CSE student specializing in AI. Exploring voice agents, LLM integrations, and the full-stack systems that make them useful.',openGraph:{type:'website',locale:'en_US',siteName:'Khusavant Choudhary',title:'Khusavant Choudhary — AI, with a human in mind.',description:'An engineering notebook of voice agents, full-stack AI, and things built with curiosity.'},twitter:{card:'summary_large_image'},robots:{index:true,follow:true},icons:{icon:'/icon.svg'}};
export const viewport: Viewport={themeColor:'#f8f7f3'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" data-scroll-behavior="smooth"><body><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<Footer/><ProjectGuide/><MascotCompanion/></body></html>}
