import { authorized } from '@/lib/session';
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export async function POST(req: NextRequest) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    ensureUploadDir();

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 });
    }

    // Validate mime type
    const mimeType = file.type || '';
    if (file.size > 10000000 || !['image/webp','image/jpeg','image/png','image/avif'].includes(mimeType)) {
      return NextResponse.json(
        { success: false, error: 'Only image files are permitted' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Format safe unique filename
    const originalName = file.name || 'image.webp';
    const ext = '.'+mimeType.split('/')[1];
    const baseName = path
      .basename(originalName, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 40);

    const safeFilename = `${baseName}-${Date.now()}${ext}`;
    const destinationPath = path.join(UPLOAD_DIR, safeFilename);

    await fs.promises.writeFile(destinationPath, buffer);

    const publicUrl = `/uploads/${safeFilename}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename: safeFilename,
      size: buffer.length,
      type: mimeType,
    });
  } catch (error: any) {
    console.error('[API /api/upload] Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'File upload failed' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!await authorized()) return new Response(null, {status:401});
  try {
    const body = await req.json();
    const url = body?.url;

    if (!url || typeof url !== 'string' || !url.startsWith('/uploads/')) {
      return NextResponse.json({ success: false, error: 'Invalid file url' }, { status: 400 });
    }

    const fileName = path.basename(url);
    const filePath = path.join(UPLOAD_DIR, fileName);

    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
      return NextResponse.json({ success: true, deleted: fileName });
    }

    return NextResponse.json({ success: false, error: 'File not found on server' }, { status: 404 });
  } catch (error: any) {
    console.error('[API /api/upload DELETE] Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete file' },
      { status: 500 }
    );
  }
}
