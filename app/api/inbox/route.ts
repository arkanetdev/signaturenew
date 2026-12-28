import { appendFile, readFile, mkdir } from 'node:fs/promises';
import { authorized } from '@/lib/session';

const file = 'data/private/inbox.jsonl';
export async function POST(req: Request) {
  const body = await req.text();
  if(body.length>24000) return Response.json({success:false},{status:413});
  const data = JSON.parse(body);
  if(typeof data?.email !== 'string' || !/^\S+@\S+\.\S+$/.test(data.email) || !data.subject)
    return Response.json({success:false,message:'Enter a valid email address.'},{status:400});
  await mkdir('data/private',{recursive:true});
  await appendFile(file,JSON.stringify({received:new Date(),data})+'\n',{mode:0o600});
  return Response.json({success:true});
}
export async function GET(){
  if(!await authorized()) return new Response(null,{status:401});
  const rows = await readFile(file,'utf8').catch((e)=>{if(e.code==='ENOENT')return ''; throw e});
  return Response.json(rows.split('\n').filter(Boolean).map(line=>JSON.parse(line)).reverse(),{headers:{'Cache-Control':'no-store'}});
}
