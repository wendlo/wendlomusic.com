/**
 * /media/download/<song> — sends the visitor to a short-lived signed link for a
 * file in the private Blob store, so large WAVs download straight from storage.
 * Behind the /media password (src/proxy.ts). Only listed files can be fetched.
 */

import { getDownloadUrl, issueSignedToken, presignUrl } from '@vercel/blob';
import { NextResponse, type NextRequest } from 'next/server';
import { fileName, ONE_SHEET, SONGS } from '../../songs';

const LINK_LIFETIME_MS = 10 * 60 * 1000;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const song = SONGS.find((s) => s.art === slug);
  const ext = request.nextUrl.searchParams.get('file') === 'art' ? 'jpg' : 'wav';
  const pathname = slug === 'one-sheet' ? ONE_SHEET : song && fileName(song, ext);
  if (!pathname) return new NextResponse('Not found.', { status: 404 });

  try {
    const validUntil = Date.now() + LINK_LIFETIME_MS;
    const token = await issueSignedToken({ pathname, operations: ['get'], validUntil });
    const { presignedUrl } = await presignUrl(token, {
      operation: 'get',
      pathname,
      access: 'private',
      validUntil,
    });
    return NextResponse.redirect(getDownloadUrl(presignedUrl), {
      status: 302,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('media download failed', pathname, error);
    return new NextResponse('That download isn’t available. Email hello@wendlomusic.com.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
