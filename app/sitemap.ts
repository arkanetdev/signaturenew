import {readServerProducts,readServerArticles,readServerCareers} from '@/lib/serverStorage';
import {SITE_CONFIG} from '@/lib/seo';
export const dynamic = 'force-dynamic';
export default async function sitemap(){
 const [products,posts,jobs]=await Promise.all([readServerProducts(),readServerArticles(),readServerCareers()]);
 return ['', '/collection','/scent-finder','/about','/blog','/careers','/contact','/privacy','/terms',
   ...products.filter(p=>p.status!=='Inactive').map(p=>'/collection/'+p.slug),
   ...posts.map(p=>'/blog/'+p.slug),
   ...jobs.filter(j=>j.status!=='Closed'&&j.status!=='Filled').map(j=>'/careers/'+j.id)
 ].map(path=>({url:SITE_CONFIG.url+path}));
}
