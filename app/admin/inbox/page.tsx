import { authorized } from '@/lib/session';
import { redirect } from 'next/navigation';
import { GET } from '../../api/inbox/route';
export const metadata={robots:{index:false}};
export default async function Inbox(){
  if(!await authorized()) redirect('/admin');
  const rows: {received:string,data:Record<string,unknown>}[] = await (await GET()).json();
  return <main className="overflow-auto p-8 max-w-4xl mx-auto w-full">
    <a href="/admin">← Studio</a>
    <h1 className="heading-section my-8">Inbox ({rows.length})</h1>
    {rows.map(({received,data},i)=><details key={i} className="border-b py-4">
      <summary className="cursor-pointer">{String(data.subject)} · {received.slice(0,10)}</summary>
      <dl>{Object.entries(data).map(([key,value])=><div key={key} className="my-2 break-words"><dt className="font-medium">{key.replaceAll('_',' ')}</dt><dd className="whitespace-pre-wrap">{String(value)}</dd></div>)}</dl>
    </details>)}
  </main>
}
