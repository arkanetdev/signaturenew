import { elixirUrl } from '@/data/elixir';
export async function GET(req: Request) {
  const url = elixirUrl(new URL(req.url).searchParams.get('slug') || '');
  if (typeof url !== 'string') return Response.json({}, { status: 404 });
  try {
    const res = await fetch('https://www.elixirbeauty.com/pages/brand/signature', {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5500),
    });
    if (res.ok) {
      const card = (await res.text())
        .split(/<product-card\s/)
        .map((part) => part.split('</product-card>')[0])
        .find((part) => part.includes('href="' + new URL(url).pathname + '"'));
      const price = card?.match(
        /<sale-price[^>]*>\s*(?:<span[^>]*>[^<]*<\/span>)?\s*([\d,.]+ AED)\s*<\/sale-price>/i,
      )?.[1];
      if (card && />\s*Sold out\s*</i.test(card)) return Response.json({ price, available: false });
      if (price)
        return Response.json({
          price,
          available:
            /<button[^>]*class="product-card__quick-add-button"[^>]*>\s*<span class="sr-only">Add to cart/i.test(
              card || '',
            ) && !/sold out|disabled/i.test(card || '')
              ? true
              : undefined,
        });
    }
  } catch {}
  return Response.json({});
}
