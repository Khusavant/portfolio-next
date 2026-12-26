'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Menu, X, Sparkles } from './icons';
export function openGuide() { window.dispatchEvent(new Event('open-project-guide')); }
export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner">
    <Link href="/" className="brand"><span className="monogram" aria-hidden="true">k<span>.</span></span><span>Khusavant<span className="brand-last"> Choudhary</span></span></Link>
    <nav aria-label="Main navigation" className={open ? 'nav-links is-open' : 'nav-links'}>
      <Link href="/#work" onClick={() => setOpen(false)}>Work</Link><Link href="/#notes" onClick={() => setOpen(false)}>Notes</Link><Link href="/lab" onClick={() => setOpen(false)}>Lab</Link><Link href="/#about" onClick={() => setOpen(false)}>About</Link><Link href="/#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={13}/></Link>
    </nav>
    <div className="header-actions"><button className="guide-nav" onClick={openGuide}><Sparkles size={15}/><span>Ask my work</span><span className="keycap" aria-hidden="true">↗</span></button><button className="menu-button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div>
  </div>{open && <div id="mobile-menu" className="mobile-menu"><Link onClick={() => setOpen(false)} href="/#work">Work</Link><Link onClick={() => setOpen(false)} href="/#notes">Notes</Link><Link onClick={() => setOpen(false)} href="/lab">Lab</Link><Link onClick={() => setOpen(false)} href="/#about">About</Link><Link onClick={() => setOpen(false)} href="/#contact">Contact ↗</Link></div>}</header>;
}
export function AskButton({ className = '', children }: { className?: string; children?: React.ReactNode }) { return <button onClick={openGuide} className={className}><Sparkles size={16}/>{children || 'Ask about my work'}</button>; }
