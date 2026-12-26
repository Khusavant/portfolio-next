'use client';
import {Download} from './icons';
export function PrintButton(){return <button className="button button-dark" onClick={()=>window.print()}><Download size={16}/> Save as PDF / Print</button>}
