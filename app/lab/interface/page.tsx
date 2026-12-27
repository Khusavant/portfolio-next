import type {Metadata} from 'next';
import {InterfaceExperiment} from '@/components/interface-experiment';
export const metadata:Metadata={title:'Interface lab — motion, glass & depth',description:'Six interactive chapters in scroll-linked motion, glassmorphism, responsive UI, and AI-assisted interface craft.'};
export default function InterfacePage(){return <InterfaceExperiment/>}
