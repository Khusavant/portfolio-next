import {NextRequest,NextResponse} from 'next/server';
import {getGuideAnswer,type GuideAnswer} from '@/lib/guide';
import {buildSystemPrompt,type PipelineTrace} from '@/lib/ai-pipeline';
export const runtime='nodejs';
const windows=new Map<string,{count:number;until:number}>();
function reply(body:unknown,status=200){return NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}})}
export async function POST(request:NextRequest){
 const started=performance.now();
 if(Number(request.headers.get('content-length')||0)>4096)return reply({error:'Please keep the question under 600 characters.'},413);
 const ip=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'local';const now=Date.now();
 for(const [k,v] of windows)if(v.until<now)windows.delete(k);
 if(windows.size>10000)return reply({error:'The guide is busy. Please try again in a minute.'},429);
 const w=windows.get(ip)||{count:0,until:now+60000};
 if(w.count>=15)return reply({error:'A few too many questions at once. Please try again in a minute.'},429);
 w.count++;windows.set(ip,w);
 let question:unknown;
 try{
  // Bound reads as well as declared Content-Length, including chunked requests.
  const reader=request.body?.getReader();let bytes=0;const chunks:Uint8Array[]=[];
  if(reader){while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>4096){await reader.cancel();return reply({error:'That request is too long.'},413)}chunks.push(value)}}
  const text=Buffer.concat(chunks).toString('utf8');question=JSON.parse(text).question;
 }catch{return reply({error:'Please send a valid question.'},400)}
 if(typeof question!=='string'||question.trim().length<2||question.length>600)return reply({error:'Please ask a question between 2 and 600 characters.'},400);
 const local=getGuideAnswer(question.trim());
 function result(answer:GuideAnswer,fallback:string|null=null){const trace:PipelineTrace={route:'/api/ask',retrieval:'keyword-based source matching',sources:answer.sources.map(s=>s.title),provider:answer.mode==='llm'?'Groq':'Local curated guide',model:answer.mode==='llm'?(process.env.GROQ_MODEL||'llama-3.3-70b-versatile'):null,elapsedMs:Math.round(performance.now()-started),fallback};return reply({...answer,trace})}
 const key=process.env.GROQ_API_KEY,redisUrl=process.env.UPSTASH_REDIS_REST_URL,redisToken=process.env.UPSTASH_REDIS_REST_TOKEN;
 if(!key||!redisUrl||!redisToken)return result(local,'External LLM mode is not configured; the curated guide answered locally.');
 if(local.answer.startsWith('I don’t'))return result(local,'No matching documented project context.');
 let failure='Redis budget request failed';
 try{
  const limit=Math.min(200,Math.max(1,Number(process.env.AI_DAILY_LIMIT)||50));const bucket=`portfolio:ai:${new Date().toISOString().slice(0,10)}`;
  const cap=await fetch(`${redisUrl.replace(/\/$/,'')}/pipeline`,{method:'POST',headers:{Authorization:`Bearer ${redisToken}`,'Content-Type':'application/json'},body:JSON.stringify([['INCR',bucket],['EXPIRE',bucket,'172800']]),signal:AbortSignal.timeout(4000),cache:'no-store'});
  if(!cap.ok){failure=`Redis budget service returned HTTP ${cap.status}`;throw new Error('Budget service unavailable')}
  failure='Redis budget response was invalid';const counts=await cap.json();const count=counts?.[0]?.result;if(typeof count!=='number')throw new Error('Budget service unavailable');
  if(count>limit)return result({...local,notice:'The daily AI allowance is used. Here is the curated project answer.'},'Daily external-model request cap reached.');
  failure='Groq inference request failed';const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.GROQ_MODEL||'llama-3.3-70b-versatile',temperature:0.2,max_tokens:350,messages:[{role:'system',content:buildSystemPrompt(local)},{role:'user',content:question}]}),signal:AbortSignal.timeout(12000),cache:'no-store'});
  if(!response.ok){failure=`Groq inference returned HTTP ${response.status}`;throw new Error('Inference unavailable')}failure='Groq returned an invalid answer';const data=await response.json();const answer=data.choices?.[0]?.message?.content;
  if(typeof answer!=='string'||!answer.trim())throw new Error('Empty response');return result({...local,answer:answer.slice(0,3000),mode:'llm'});
 }catch{return result({...local,notice:'AI is temporarily unavailable. Here is the curated project answer.'},`${failure}; curated recovery succeeded.`)}
}
