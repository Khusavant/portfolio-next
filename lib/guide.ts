import { projects, profile, repoUrl } from './projects';
export type GuideAnswer = { answer: string; sources: { title: string; href: string }[]; mode: 'curated' | 'llm'; notice?: string };
const keywords: Record<string,string[]> = {
 'student-os':['studentos','student','study','studying','notes','supabase','flashcards','planner','planning','rag','memory','dashboard','orchestrator','nextjs'],
 'agentic-ai':['agentic','voice','whisper','wake','speech','audio','tools','tool','confirmation','confirm','desktop','groq','routing','agents','agent'],
 'neural-nexus':['neural','nexus','crm','churn','retention','team','capstone','shap','explainable','contribution','contribute','role','llm','email','prediction'],
 'fridge-vision':['fridge','fridgevision','vision','tensorflow','tensorflowjs','computer','groceries','grocery','detection','webgl','mobilenet','coco','image','nutrition'],
};
const ignore=new Set(['a','an','the','is','are','what','which','who','how','do','does','i','you','your','his','he','me','my','can','about','of','in','and','to','for','it','with','build','built','project','projects','work','use','uses','tell','show','best','demonstrates']);
export function getGuideAnswer(question: string): GuideAnswer {
 const q=question.toLowerCase(); const tokens=q.replace(/[^a-z0-9]+/g,' ').split(/\s+/).filter(t=>t&&!ignore.has(t));
 if (tokens.some(t=>['contact','hire','hiring','reach','linkedin','connect'].includes(t)) || /email address/.test(q)) return {answer:`You can reach Khusavant at ${profile.email}. His public profiles are GitHub, LinkedIn, and LeetCode. For a collaboration or an opportunity, email is the simplest starting point.`,sources:[{title:'Contact Khusavant',href:'/#contact'}],mode:'curated'};
 if (tokens.some(t=>['education','degree','college','university','background','student','year'].includes(t)) && !tokens.some(t=>['studentos','notes','agent','agents','dashboard','study'].includes(t))) return {answer:'Khusavant Choudhary is a third-year BTech Computer Science student specializing in Artificial Intelligence. His portfolio focuses on voice agents, LLM integrations, full-stack applications, and browser-based computer vision. No professional employment history is claimed here.',sources:[{title:'About Khusavant',href:'/#about'}],mode:'curated'};
 if (tokens.some(t=>['skills','stack','technologies','languages','resume','résumé'].includes(t))) return {answer:'The featured projects use Python, Next.js, React, Supabase, and Groq for full-stack AI systems; faster-whisper and openWakeWord for voice; and TensorFlow.js for browser-based computer vision. Neural Nexus also includes a FastAPI backend. The résumé summarizes his education, projects, and documented contributions.',sources:[{title:'Résumé',href:'/resume'},{title:'Selected work',href:'/#work'}],mode:'curated'};
 const ranked=projects.map(p=>({p,score:tokens.reduce((sum,t)=>sum+(keywords[p.slug].includes(t)?1:0),0)})).sort((a,b)=>b.score-a.score);
 if(!ranked[0].score) {
  if(tokens.length===0 || tokens.every(t=>['hello','hi','hey','overview','summary'].includes(t))) return {answer:'Start with StudentOS for a web-and-voice system, Agentic AI for structured tool routing, or Neural Nexus for a team capstone combining a CRM with AI. Each case study includes the architecture, source links, and current limitations.',sources:projects.slice(0,3).map(p=>({title:p.title,href:`/projects/${p.slug}`})),mode:'curated'};
  return {answer:'I don’t have documented information about that. I can help with Khusavant’s featured projects, technical stack, education, and contact details. Try asking how Agentic AI routes tools, or what his role was in Neural Nexus.',sources:[{title:'Explore the projects',href:'/#work'}],mode:'curated'};
 }
 const p=ranked[0].p;
 const detail=/limit|offline|production|accuracy|benchmark|safe|risk/.test(q)?p.limitation:/contribut|role|team|personally/.test(q)?`${p.role}. ${p.approach}`:/architect|how|implement|routing|memory|tool/.test(q)?p.approach+' '+p.decisions[0].body:p.summary+' '+p.approach;
 return {answer:`${p.title}: ${detail}`,sources:[{title:`${p.title} case study`,href:`/projects/${p.slug}`},{title:'Source repository',href:repoUrl(p)}],mode:'curated'};
}
export function guideContext() { return projects.map(p=>({title:p.title,summary:p.summary,role:p.role,status:p.status,approach:p.approach,decisions:p.decisions,limitation:p.limitation})); }
