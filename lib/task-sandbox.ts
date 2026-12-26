export type DemoTask={id:string;title:string;done:boolean};
export type TaskAction={action:'create';title:string}|{action:'toggle';id:string}|{action:'reset'};
export function parseTaskAction(value:unknown):TaskAction{
 if(!value||typeof value!=='object')throw new Error('Send a task action.');const v=value as Record<string,unknown>;
 if(v.action==='reset')return {action:'reset'};
 if(v.action==='create'){if(typeof v.title!=='string'||v.title.trim().length<2||v.title.trim().length>100)throw new Error('Use a task title between 2 and 100 characters.');return {action:'create',title:v.title.trim()}}
 if(v.action==='toggle'){if(typeof v.id!=='string'||!/^[a-f0-9-]{36}$/i.test(v.id))throw new Error('Choose a valid task.');return {action:'toggle',id:v.id}}
 throw new Error('That action is not supported.');
}
export function sameDemoOrigin(origin:string|null,host:string,protocol:string){
 if(!origin)return true;
 if(!['http','https','http:','https:'].includes(protocol))return false;
 try{return new URL(origin).origin===new URL(`${protocol.replace(/:$/,'')}://${host}`).origin}catch{return false}
}
