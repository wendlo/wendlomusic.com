/**
 * /media/download/<song> — streams a file from the private Blob store. It goes
 * through the site (not a direct storage link) so the saved file is named
 * "Wendlo - <title>.wav", with real spaces. Only listed files can be fetched.
 */

import { get } from '@vercel/blob';
import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE, isUnlocked } from '../../auth';
import { fileName, ONE_SHEET, SONGS } from '../../songs';

/** Time allowed to finish a large WAV on a slow connection (seconds). */
export const maxDuration = 300;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  // checked here as well as in src/proxy.ts, next to the code that reads files
  if (!isUnlocked(request.cookies.get(COOKIE)?.value)) {
    return NextResponse.redirect(new URL('/media/unlock', request.url));
  }

  const { slug } = await params;
  const song = SONGS.find((s) => s.art === slug);
  const ext = request.nextUrl.searchParams.get('file') === 'art' ? 'jpg' : 'wav';
  const pathname = slug === 'one-sheet' ? ONE_SHEET : song && fileName(song, ext);
  if (!pathname) return new NextResponse('Not found.', { status: 404 });

  try {
    const file = await get(pathname, {
      access: 'private',
      // keeps content-length matching the bytes we pass on
      headers: { 'accept-encoding': 'identity' },
    });
    if (file?.statusCode !== 200) throw new Error('file not found in storage');

    const headers = new Headers({
      'Content-Type': file.blob.contentType,
      // file names come from songs.ts: plain ASCII with no double quotes
      'Content-Disposition': `attachment; filename="${pathname}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    if (file.blob.size) headers.set('Content-Length', String(file.blob.size));
    return new NextResponse(file.stream, { headers });
  } catch (error) {
    console.error('media download failed', pathname, error);
    return new NextResponse('That download isn’t available. Email hello@wendlomusic.com.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
