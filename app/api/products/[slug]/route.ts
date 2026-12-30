import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import { publicCatalogue, readServerProducts, writeServerProducts, deleteUnusedUploadFiles } from '@/lib/serverStorage';
import { SLUG_ALIASES } from '@/data/products';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const products = await authorized() ? await readServerProducts() : (await publicCatalogue()).products;
    const resolvedSlug = SLUG_ALIASES[slug] || slug;

    const product = products.find((p) => p.slug === resolvedSlug || p.slug === slug);
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    const { slug } = await params;
    const body = await req.json();
    const products = await readServerProducts();

    const resolvedSlug = SLUG_ALIASES[slug] || slug;
    const index = products.findIndex((p) => p.slug === resolvedSlug || p.slug === slug);

    if (index === -1) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    const oldProduct = products[index];
    const updated = [...products];
    updated[index] = { ...updated[index], ...body };
    await writeServerProducts(updated);

    // Clean up replaced images from disk if no longer used
    const replacedImages: string[] = [];
    if (oldProduct.image && oldProduct.image !== updated[index].image) {
      replacedImages.push(oldProduct.image);
    }
    if (oldProduct.hoverImage && oldProduct.hoverImage !== updated[index].hoverImage) {
      replacedImages.push(oldProduct.hoverImage);
    }
    const deletedImages = await deleteUnusedUploadFiles(replacedImages);

    return NextResponse.json({
      success: true,
      product: updated[index],
      products: updated,
      deletedImages,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    const { slug } = await params;
    let bodyImages: string[] = [];
    try {
      const body = await req.json();
      if (body?.images && Array.isArray(body.images)) {
        bodyImages = body.images;
      }
    } catch {
      // Body may be absent on standard DELETE requests
    }

    const products = await readServerProducts();
    const resolvedSlug = SLUG_ALIASES[slug] || slug;
    const targetProduct = products.find((p) => p.slug === resolvedSlug || p.slug === slug);
    const filtered = products.filter((p) => p.slug !== resolvedSlug && p.slug !== slug);

    // Collect candidate images from the target product and request body
    const candidateImages = new Set<string>();
    if (targetProduct) {
      if (targetProduct.image) candidateImages.add(targetProduct.image);
      if (targetProduct.hoverImage) candidateImages.add(targetProduct.hoverImage);
    }
    for (const img of bodyImages) {
      if (typeof img === 'string' && img.trim()) {
        candidateImages.add(img.trim());
      }
    }

    await writeServerProducts(filtered);

    // Clean up image files from public/uploads/ if not used by any remaining products or articles
    const deletedImages = await deleteUnusedUploadFiles(Array.from(candidateImages));

    return NextResponse.json({
      success: true,
      deletedSlug: slug,
      deletedImages,
      count: filtered.length,
      products: filtered,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
