/**
 * Password gate for /media (the page we send to radio, press and bookers).
 *
 * Anyone without the cookie is sent to our own password screen,
 * /media/unlock (see src/app/media/auth.ts). With no MEDIA_PASSWORD
 * configured the page stays closed.
 */

import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE, isUnlocked, mediaPassword } from './app/media/auth';

export const config = { matcher: ['/media/:path*'] };

export function proxy(request: NextRequest) {
  if (!mediaPassword()) {
    return new NextResponse('This page is not set up yet.', { status: 503 });
  }
  if (
    request.nextUrl.pathname === '/media/unlock' ||
    isUnlocked(request.cookies.get(COOKIE)?.value)
  ) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL('/media/unlock', request.url));
}
