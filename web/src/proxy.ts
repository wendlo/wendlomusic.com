/**
 * Password gate for /media (the page we send to radio, press and bookers).
 *
 * Uses the browser's own sign-in prompt (HTTP Basic auth), so the site still
 * sets no cookies. Any username works; the password is the MEDIA_PASSWORD
 * environment variable. This repo is public: never put the password here.
 * With no password configured the page stays closed.
 */

import { NextResponse, type NextRequest } from 'next/server';

export const config = { matcher: ['/media/:path*'] };

export function proxy(request: NextRequest) {
  const password = process.env.MEDIA_PASSWORD;
  if (!password) {
    return new NextResponse('This page is not set up yet.', { status: 503 });
  }

  const [scheme, encoded] = (request.headers.get('authorization') ?? '').split(' ');
  if (scheme === 'Basic' && encoded) {
    try {
      const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      const decoded = new TextDecoder().decode(bytes);
      if (decoded.slice(decoded.indexOf(':') + 1) === password) {
        return NextResponse.next();
      }
    } catch {
      // malformed header: fall through to the prompt
    }
  }

  return new NextResponse('Password required.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Wendlo media", charset="UTF-8"' },
  });
}
