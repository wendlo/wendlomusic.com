/**
 * /media/unlock — the password screen for /media. Works without JavaScript:
 * the form posts to a server action that sets the cookie.
 */

import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { COOKIE, COOKIE_DAYS, cookieValue, isCorrectPassword, mediaPassword } from '../auth';
import '@/styles/privacy.css';
import '../media.css';

export const metadata: Metadata = {
  title: 'Media — Wendlo',
  robots: { index: false, follow: false },
};

const EMAIL = 'hello@wendlomusic.com';

async function unlock(formData: FormData) {
  'use server';

  if (!isCorrectPassword(String(formData.get('password') ?? ''))) {
    // slows down guessing
    await new Promise((resolve) => setTimeout(resolve, 1000));
    redirect('/media/unlock?wrong=1');
  }

  (await cookies()).set(COOKIE, cookieValue(mediaPassword()), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/media',
    maxAge: COOKIE_DAYS * 24 * 60 * 60,
  });
  redirect('/media');
}

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ wrong?: string }>;
}) {
  const wrong = !!(await searchParams).wrong;

  return (
    <main className="pv">
      <header className="pv-top">
        <Link className="pv-logo" href="/" aria-label="Wendlo — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wendlo-logo.gif" alt="Wendlo" width={2500} height={441} />
        </Link>
        <Link className="pv-back" href="/">
          ← back to the site
        </Link>
      </header>

      <article className="pv-doc md-gate">
        <h1>Media</h1>
        <p>Music, artwork and track details for radio, press and bookers.</p>

        <form action={unlock}>
          <label htmlFor="md-password">Password</label>
          <div className="md-row">
            <input
              id="md-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              autoFocus
              aria-invalid={wrong || undefined}
              aria-describedby={wrong ? 'md-error' : undefined}
            />
            <button type="submit">Come in</button>
          </div>
          {wrong ? (
            <p id="md-error" className="md-error" role="alert">
              That password didn’t work. Please try again.
            </p>
          ) : null}
        </form>

        <p className="md-help">
          Don’t have it? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </article>
    </main>
  );
}
