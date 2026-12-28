import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import { readServerCategories, writeServerCategories, CategoryItem } from '@/lib/serverStorage';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const categories = await readServerCategories();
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

    await writeServerCategories(categories);
    return NextResponse.json({ success: true, count: categories.length, categories });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
