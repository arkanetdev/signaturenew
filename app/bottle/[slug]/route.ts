import { readFile } from 'node:fs/promises';
// Display just the flacon from the supplied set photograph, retaining the original label.
// Only fixed catalogue assets are served. The originals also remain in the product gallery.
const windows: Record<string, [string, string]> = {
  celi: ['celi-mini-box', '98 219 139 340'],
  'discovery-set': ['discovery-set', '287 412 170 146'],
  ...Object.fromEntries(
    ['jade', 'diamond', 'chamonix', 'st-tropez', 'cote-d-azur'].map((s) => [
      s + '-diffuser',
      [s + '-diffuser', '338 352 218 350'],
    ]),
  ),
};
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(windows, slug)) return new Response(null, { status: 404 });
  const [asset, view] = windows[slug];
  const data = await readFile('public/assets/' + asset + '.webp');
  const diffuser = slug.endsWith('-diffuser');
  const clip =
    slug === 'discovery-set'
      ? 'M353 422 Q372 416 392 422 L394 536 Q372 542 350 536 Z M302 431 Q312 424 322 428 L323 451 L325 455 V536 Q312 542 299 540 L300 452 L302 451Z M419 428 Q429 424 439 428 L439 452 L442 454 L443 536 Q432 545 417 538 L418 453 L420 451Z'
      : diffuser
        ? 'M405 364 H495 V379 L480 382 V417 L535 446 L538 667 L500 689 L413 692 L354 668 L355 447 L414 417 V381 L403 378Z'
        : slug === 'celi' && new URL(request.url).searchParams.has('silhouette')
          ? 'M123 227 Q123 223 167 223 T211 227 V298 H225 Q230 298 230 305 V551 Q230 556 225 556 H110 Q105 556 105 551 V305 Q105 298 110 298 H124Z'
          : 'M0 0H720V720H0Z';
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="${view.split(' ')[2]}" height="${view.split(' ')[3]}"><clipPath id="b"><path d="${clip}"/></clipPath><image clip-path="url(#b)" width="${slug === 'discovery-set' ? 540 : 720}" height="720" href="data:image/webp;base64,${data.toString('base64')}"/></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' } },
  );
}
