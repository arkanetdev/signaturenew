import { publicCatalogue, readServerArticles, readServerCareers } from '@/lib/serverStorage';
import { SITE_CONFIG } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const [{ products, categories }, posts, jobs] = await Promise.all([
    publicCatalogue(),
    readServerArticles(),
    readServerCareers(),
  ]);
  return [
    '',
    '/collection',
    '/discover',
    '/stone-to-scent',
    ...categories
      .filter((c) =>
        ['gemstone', 'lights', 'pos', 'femme-homme', 'home-fragrances', 'discovery-set'].includes(c.id),
      )
      .map((c) => '/editions/' + c.slug),
    '/boutiques',
    '/showcase',
    '/about',
    '/blog',
    '/careers',
    '/contact',
    ...products.filter((p) => p.status !== 'Inactive').map((p) => '/collection/' + p.slug),
    ...posts.map((p) => '/blog/' + p.slug),
    ...jobs.filter((j) => j.status !== 'Closed' && j.status !== 'Filled').map((j) => '/careers/' + j.id),
  ].map((path) => ({ url: SITE_CONFIG.url + path }));
}
