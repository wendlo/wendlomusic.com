/**
 * Password check for /media. The password is the MEDIA_PASSWORD environment
 * variable (this repo is public: never put it here). A visitor who types it
 * gets one cookie holding a value derived from it, so changing the password
 * signs everyone out. Server-only.
 */

import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE = 'wendlo_media';
export const COOKIE_DAYS = 30;

export const mediaPassword = () => process.env.MEDIA_PASSWORD?.trim() || '';

const same = (a: string, b: string) =>
  timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

export const cookieValue = (password: string) =>
  createHmac('sha256', password).update('wendlo-media-v1').digest('hex');

export const isCorrectPassword = (typed: string) =>
  !!mediaPassword() && same(typed.trim(), mediaPassword());

export const isUnlocked = (cookie: string | undefined) =>
  !!mediaPassword() && !!cookie && same(cookie, cookieValue(mediaPassword()));
