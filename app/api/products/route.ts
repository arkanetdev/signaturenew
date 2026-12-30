import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import { publicCatalogue, readServerProducts, writeServerProducts, deleteUnusedUploadFiles } from '@/lib/serverStorage';
import { Product } from '@/data/products';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const products = await authorized() ? await readServerProducts() : (await publicCatalogue()).products;
    return NextResponse.json(
      { success: true, count: products.length, products },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
        },
      }
    );
  } catch (error: any) {
    console.error('[API /api/products] GET Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to read products' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    const body = await req.json();
    const current = await readServerProducts();
    let updatedProducts: Product[] | null = null;
    let singleProductResult: Product | null = null;

    // 1. If payload is an array, save entire updated catalog
    if (Array.isArray(body)) {
      updatedProducts = body;
    } else if (body.products && Array.isArray(body.products)) {
      // 2. If payload has { products: [...] }
      updatedProducts = body.products;
    } else if (body && body.slug) {
      // 3. If payload is a single product, add or update it
      const index = current.findIndex((p) => p.slug === body.slug);
      if (index >= 0) {
        updatedProducts = [...current];
        updatedProducts[index] = { ...updatedProducts[index], ...body };
        singleProductResult = updatedProducts[index];
      } else {
        updatedProducts = [body, ...current];
        singleProductResult = body;
      }
    }

    if (updatedProducts) {
      const submitted = new Set(updatedProducts.map(p => p.slug));
      updatedProducts = updatedProducts.concat(current.filter(p => p.status === "Inactive" && !submitted.has(p.slug)));
      await writeServerProducts(updatedProducts);

      // Clean up any uploaded photos from previous catalog that were replaced or removed
      const previousUploads = current.flatMap((p) => [p.image, p.hoverImage]).filter(Boolean);
      await deleteUnusedUploadFiles(previousUploads);

      if (singleProductResult) {
        return NextResponse.json({
          success: true,
          product: singleProductResult,
          products: updatedProducts,
        });
      }

      return NextResponse.json({
        success: true,
        count: updatedProducts.length,
        products: updatedProducts,
      });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid product payload format' },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('[API /api/products] POST Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to save products' },
      { status: 500 }
    );
  }
}
