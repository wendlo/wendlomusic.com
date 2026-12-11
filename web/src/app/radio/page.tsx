/**
 * /radio — downloads and track details for radio stations. Unlisted (not in
 * the nav or sitemap, noindex) and password-protected by src/proxy.ts.
 *
 * RADIO_DOWNLOAD_URL is the shared Dropbox/Drive folder holding the WAVs,
 * cover art and one sheet. It is an env var because this repo is public.
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import { SONGS } from './songs';
import '@/styles/privacy.css';
import './radio.css';

export const metadata: Metadata = {
  title: 'For radio — Wendlo',
  robots: { index: false, follow: false },
};

/** Read the env var on each request, not at build time. */
export const dynamic = 'force-dynamic';

const EMAIL = 'hello@wendlomusic.com';

export default function RadioPage() {
  const url = process.env.RADIO_DOWNLOAD_URL?.trim();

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

      <article className="pv-doc">
        <h1>For radio</h1>
        <p>
          Thanks for playing our music! Need something else? Email{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        {url ? (
          <p>
            <a className="rd-button" href={url} rel="noopener noreferrer">
              Download WAVs, cover art and one sheet
            </a>
          </p>
        ) : (
          <p>Our download folder is on its way. Email us and we’ll send files.</p>
        )}

        <ul className="rd-songs">
          {SONGS.map((s) => (
            <li key={s.isrc}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/radio/${s.art}.jpg`} alt="" width={120} height={120} loading="lazy" />
              <div>
                <h2>{s.title}</h2>
                <p>
                  {s.released} · {s.genre}
                </p>
                <p>Written by {s.writers}</p>
                <p>
                  ISRC {s.isrc}
                  {s.upc ? ` · UPC ${s.upc}` : ''}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
