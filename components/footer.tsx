import Link from 'next/link';
import { ArrowUpRight } from './icons';
import { profile } from '@/lib/projects';
export function Footer() { return <footer className="site-footer"><div><Link href="/" className="footer-name">Khusavant Choudhary<span> © {new Date().getFullYear()}</span></Link><p>A work in progress. Just like the person behind it.</p></div><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode <ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a></div></footer>; }
