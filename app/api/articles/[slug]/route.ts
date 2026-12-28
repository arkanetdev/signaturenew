import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import { readServerArticles, writeServerArticles, deleteUnusedUploadFiles } from '@/lib/serverStorage';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const articles = await readServerArticles();

    const article = articles.find((a) => a.slug === slug);
    if (!article) {
      return NextResponse.json({ success: false, error: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, article });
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
    const articles = await readServerArticles();

    const index = articles.findIndex((a) => a.slug === slug);
    if (index === -1) {
      return NextResponse.json({ success: false, error: 'Article not found' }, { status: 404 });
    }

    const oldArticle = articles[index];
    const updated = [...articles];
    updated[index] = { ...updated[index], ...body };
    await writeServerArticles(updated);

    // Clean up replaced images from disk if no longer used
    const replacedImages: string[] = [];
    if (oldArticle.image && oldArticle.image !== updated[index].image) {
      replacedImages.push(oldArticle.image);
    }
    if (oldArticle.heroImage && oldArticle.heroImage !== updated[index].heroImage) {
      replacedImages.push(oldArticle.heroImage);
    }
    const deletedImages = await deleteUnusedUploadFiles(replacedImages);

    return NextResponse.json({
      success: true,
      article: updated[index],
      articles: updated,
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
      // Body may be absent
    }

    const articles = await readServerArticles();
    const targetArticle = articles.find((a) => a.slug === slug);
    const filtered = articles.filter((a) => a.slug !== slug);

    // Collect candidate images from the target article and request body
    const candidateImages = new Set<string>();
    if (targetArticle) {
      if (targetArticle.image) candidateImages.add(targetArticle.image);
      if (targetArticle.heroImage) candidateImages.add(targetArticle.heroImage);
    }
    for (const img of bodyImages) {
      if (typeof img === 'string' && img.trim()) {
        candidateImages.add(img.trim());
      }
    }

    await writeServerArticles(filtered);

    // Safely delete unreferenced image files from public/uploads/
    const deletedImages = await deleteUnusedUploadFiles(Array.from(candidateImages));

    return NextResponse.json({
      success: true,
      deletedSlug: slug,
      deletedImages,
      count: filtered.length,
      articles: filtered,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
