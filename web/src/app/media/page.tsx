/**
 * /media — downloads and track details for radio, press and bookers. Unlisted
 * (not in the nav or sitemap, noindex) and password-protected by src/proxy.ts.
 * Files are served from a private Vercel Blob store via ./download/[slug].
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import { SONGS } from './songs';
import '@/styles/privacy.css';
import './media.css';

export const metadata: Metadata = {
  title: 'Media — Wendlo',
  robots: { index: false, follow: false },
};

/** Read the env vars on each request, not at build time. */
export const dynamic = 'force-dynamic';

const EMAIL = 'hello@wendlomusic.com';

export default function MediaPage() {
  // set by Vercel when a Blob store is connected to the project
  const hasFiles = !!(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);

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
        <h1>Media</h1>
        <p>
          Thanks for your interest in our music! Need something else? Email{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        {hasFiles ? (
          <p>
            {/* plain <a>: a download must not be prefetched by next/link */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="md-button" href="/media/download/one-sheet">
              Download one sheet
            </a>
          </p>
        ) : (
          <p>Downloads are on the way. Email us and we’ll send files.</p>
        )}

        <ul className="md-songs">
          {SONGS.map((s) => (
            <li key={s.isrc}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/media/${s.art}.jpg`} alt="" width={120} height={120} loading="lazy" />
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
                {hasFiles ? (
                  <p className="md-links">
                    <a className="md-button" href={`/media/download/${s.art}`}>
                      WAV<span className="md-sr"> of {s.title}</span>
                    </a>
                    <a href={`/media/download/${s.art}?file=art`}>
                      Cover art<span className="md-sr"> for {s.title}</span>
                    </a>
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
