import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import { readServerCareers, writeServerCareers, StoredJobPosition } from '@/lib/serverStorage';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const careers = await readServerCareers();
    return NextResponse.json(
      { success: true, count: careers.length, careers },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
        },
      }
    );
  } catch (error: any) {
    console.error('[API /api/careers] GET Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to read careers' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    const body = await req.json();

    // 1. If payload is an array, save entire updated careers list
    if (Array.isArray(body)) {
      await writeServerCareers(body);
      return NextResponse.json({ success: true, count: body.length, careers: body });
    }

    // 2. If payload has { careers: [...] }
    if (body.careers && Array.isArray(body.careers)) {
      await writeServerCareers(body.careers);
      return NextResponse.json({
        success: true,
        count: body.careers.length,
        careers: body.careers,
      });
    }

    // 3. If payload is a single job position, add or update it
    if (body && body.id) {
      const current = await readServerCareers();
      const index = current.findIndex((j) => j.id === body.id);
      let updated: StoredJobPosition[];

      if (index >= 0) {
        // Update existing
        updated = [...current];
        updated[index] = { ...updated[index], ...body };
      } else {
        // Insert new job at top
        updated = [body, ...current];
      }

      await writeServerCareers(updated);
      return NextResponse.json({ success: true, job: body, careers: updated });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid career payload format' },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('[API /api/careers] POST Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to save careers' },
      { status: 500 }
    );
  }
}
