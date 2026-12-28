import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import { readServerArticles, writeServerArticles, deleteUnusedUploadFiles } from '@/lib/serverStorage';
import { ArticleData } from '@/data/blogArticles';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const articles = await readServerArticles();
    return NextResponse.json(
      { success: true, count: articles.length, articles },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
        },
      }
    );
  } catch (error: any) {
    console.error('[API /api/articles] GET Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to read articles' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    const body = await req.json();
    const current = await readServerArticles();
    let updatedArticles: ArticleData[] | null = null;
    let singleArticleResult: ArticleData | null = null;

    // 1. If payload is an array, save entire updated catalog
    if (Array.isArray(body)) {
      updatedArticles = body;
    } else if (body.articles && Array.isArray(body.articles)) {
      // 2. If payload has { articles: [...] }
      updatedArticles = body.articles;
    } else if (body && body.slug) {
      // 3. If payload is a single article, add or update it
      const index = current.findIndex((a) => a.slug === body.slug);
      if (index >= 0) {
        updatedArticles = [...current];
        updatedArticles[index] = { ...updatedArticles[index], ...body };
        singleArticleResult = updatedArticles[index];
      } else {
        updatedArticles = [body, ...current];
        singleArticleResult = body;
      }
    }

    if (updatedArticles) {
      await writeServerArticles(updatedArticles);

      // Clean up any uploaded photos from previous articles that were replaced or removed
      const previousUploads = current.flatMap((a) => [a.image, a.heroImage]).filter(Boolean);
      await deleteUnusedUploadFiles(previousUploads);

      if (singleArticleResult) {
        return NextResponse.json({
          success: true,
          article: singleArticleResult,
          articles: updatedArticles,
        });
      }

      return NextResponse.json({
        success: true,
        count: updatedArticles.length,
        articles: updatedArticles,
      });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid article payload format' },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('[API /api/articles] POST Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to save articles' },
      { status: 500 }
    );
  }
}
