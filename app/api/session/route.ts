import { cookies } from 'next/headers';
import { authorized, signature } from '@/lib/session';

export async function GET() {
  return Response.json({ authenticated: await authorized() });
}
export async function POST(req:Request) {
  if (!process.env.ADMIN_PASSWORD) return Response.json({message:'Set ADMIN_PASSWORD on the server to enable the studio.'},{status:503});
  const {username,password,remember} = await req.json();
  if (username !== (process.env.ADMIN_USERNAME || 'admin') || password !== process.env.ADMIN_PASSWORD) {
    return Response.json({message:'Incorrect login details.'},{status:401});
  }
  const maxAge = remember ? 604800 : 28800;
  const expiry = String(Date.now()+maxAge*1000);
  (await cookies()).set('studio',expiry+'.'+signature(expiry),{httpOnly:true,sameSite:'strict',secure:req.headers.get('x-forwarded-proto')==='https',maxAge});
  return Response.json({authenticated:true});
}
export async function DELETE(){
  (await cookies()).delete('studio');
  return Response.json({authenticated:false});
}
