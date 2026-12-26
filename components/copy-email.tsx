'use client';
import {useEffect, useRef, useState} from 'react';
import {Check, Copy} from './icons';
import {profile} from '@/lib/projects';
export function CopyEmail(){const [state,setState]=useState('Copy email');const timer=useRef<ReturnType<typeof setTimeout>|null>(null);useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);return <button className="copy-email" onClick={async()=>{try{await navigator.clipboard.writeText(profile.email);setState('Email copied');}catch{setState('Use the email link to connect');}if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setState('Copy email'),3000)}}>{state==='Email copied'?<Check size={15}/>:<Copy size={15}/>}<span aria-live="polite">{state}</span></button>}
