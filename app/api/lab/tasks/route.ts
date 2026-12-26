import {NextRequest,NextResponse} from 'next/server';
import {randomUUID} from 'node:crypto';
import {parseTaskAction,sameDemoOrigin,type DemoTask} from '@/lib/task-sandbox';
export const runtime='nodejs';export const dynamic='force-dynamic';
type Session={tasks:DemoTask[];expires:number;writes:number;window:number};
const sessions=new Map<string,Session>();const COOKIE='notebook_demo';
function seeds():DemoTask[]{return [{id:randomUUID(),title:'Explore the voice-agent architecture',done:false},{id:randomUUID(),title:'Read a build note',done:true}]}
function session(request:NextRequest){const now=Date.now();for(const [key,value]of sessions)if(value.expires<now)sessions.delete(key);let id=request.cookies.get(COOKIE)?.value;let state=id?sessions.get(id):undefined;if(!state){if(sessions.size>=500)throw new Error('The sandbox is busy. Try again shortly.');id=randomUUID();state={tasks:seeds(),expires:now+30*60*1000,writes:0,window:now+60000};sessions.set(id,state)}return {id:id!,state}}
function response(request:NextRequest,id:string,data:unknown,status=200){const r=NextResponse.json(data,{status,headers:{'Cache-Control':'no-store'}});r.cookies.set(COOKIE,id,{httpOnly:true,sameSite:'lax',secure:request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim()==='https'||request.nextUrl.protocol==='https:',path:'/api/lab',maxAge:1800});return r}
export async function GET(request:NextRequest){try{const {id,state}=session(request);return response(request,id,{tasks:state.tasks,storage:'temporary session memory',requestId:randomUUID()})}catch{return NextResponse.json({error:'The sandbox is busy. Try again shortly.'},{status:503,headers:{'Cache-Control':'no-store'}})}}
export async function POST(request:NextRequest){
 const origin=request.headers.get('origin');const host=request.headers.get('host')||request.nextUrl.host;const protocol=request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim()||request.nextUrl.protocol;if(!sameDemoOrigin(origin,host,protocol))return NextResponse.json({error:'This sandbox accepts requests from this website only.'},{status:403});
 if(Number(request.headers.get('content-length')||0)>1024)return NextResponse.json({error:'That request is too large.'},{status:413});
 let parsed:ReturnType<typeof parseTaskAction>;
 try{const reader=request.body?.getReader();let size=0;const chunks:Uint8Array[]=[];if(reader)while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1024){await reader.cancel();return NextResponse.json({error:'That request is too large.'},{status:413})}chunks.push(value)}parsed=parseTaskAction(JSON.parse(Buffer.concat(chunks).toString('utf8')))}catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Please send a valid task action.'},{status:400,headers:{'Cache-Control':'no-store'}})}
 try{const {id,state}=session(request);const now=Date.now();if(state.window<now){state.writes=0;state.window=now+60000}if(++state.writes>20)return response(request,id,{error:'Pause for a moment; try again in a minute.'},429);
  if(parsed.action==='create'){if(state.tasks.length>=8)return response(request,id,{error:'This small sandbox holds up to 8 tasks. Reset it to start again.'},409);state.tasks.push({id:randomUUID(),title:parsed.title,done:false})}
  else if(parsed.action==='toggle'){const task=state.tasks.find(t=>t.id===parsed.id);if(!task)return response(request,id,{error:'That task has expired. Refresh the sandbox.'},404);task.done=!task.done}
  else state.tasks=seeds();
  return response(request,id,{tasks:state.tasks,storage:'temporary session memory',requestId:randomUUID()},parsed.action==='create'?201:200);
 }catch{return NextResponse.json({error:'The sandbox is busy. Try again shortly.'},{status:503,headers:{'Cache-Control':'no-store'}})}
}
