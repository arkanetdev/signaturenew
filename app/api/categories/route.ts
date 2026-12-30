import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import { readServerProducts, readServerCategories, writeServerCategories, CategoryItem } from '@/lib/serverStorage';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const all = await readServerCategories();
    const categories = await authorized() ? all : all.filter(c => c.status === 'Active').sort((a,b) => (a.order ?? 999) - (b.order ?? 999));
    return NextResponse.json({ success: true, count: categories.length, categories });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    const body = await req.json();
    const categories: CategoryItem[] = Array.isArray(body)
      ? body
      : body.categories && Array.isArray(body.categories)
      ? body.categories
      : null;

    if (!categories) {
      return NextResponse.json(
        { success: false, error: 'Expected an array of categories' },
        { status: 400 }
      );
    }

    const products = await readServerProducts();
    const duplicate = (['id', 'name', 'slug'] as const).some(key =>
      new Set(categories.map(c => c[key]?.trim().toLowerCase())).size !== categories.length);
    if (duplicate || categories.some(c => !c.id || !c.name?.trim() || !/^[a-z0-9-]+$/.test(c.slug)
      || (c.image && !/^(?:\/[^/]|https:\/\/)/.test(c.image))) ||
      products.some(p => !categories.some(c => c.id === p.categoryId))) {
      return NextResponse.json({error: 'Duplicate, invalid or assigned category'}, {status: 400});
    }
    await writeServerCategories(categories);
    return NextResponse.json({ success: true, count: categories.length, categories });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
