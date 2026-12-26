import type {Metadata} from 'next';
import {InterfaceExperiment} from '@/components/interface-experiment';
export const metadata:Metadata={title:'Interface lab — motion, glass & depth',description:'A separate interactive experiment in scroll-linked motion, glassmorphism, and responsive interface craft.'};
export default function InterfacePage(){return <InterfaceExperiment/>}
