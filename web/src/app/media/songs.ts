/**
 * Songs listed on /media, newest first. Add new releases at the top.
 *
 * Downloads come from the private Vercel Blob store, using these file names:
 * "Wendlo - <title>.wav" and "Wendlo - <title>.jpg".
 */

export type Song = {
  title: string;
  art: string;
  released: string;
  writers: string;
  genre: string;
  isrc: string;
  upc?: string;
};

const CJ = 'Chelsea Hamilton, Jacob Hamilton';

export const SONGS: Song[] = [
  { title: 'Effervescence', art: 'effervescence', released: 'Aug 26, 2026', writers: 'Jacob Hamilton, Chelsea Hamilton', genre: 'Pop', isrc: 'QT6HL2689591', upc: '882061380488' },
  { title: 'Spenard', art: 'spenard', released: 'Mar 26, 2026', writers: 'Chelsea Hamilton', genre: 'Singer/Songwriter', isrc: 'QZTAX2604776', upc: '825702513944' },
  { title: 'Love Me', art: 'love-me', released: 'Feb 13, 2026', writers: 'Chelsea Hamilton', genre: 'Singer/Songwriter', isrc: 'QZK6M2656917', upc: '821438033305' },
  { title: 'Untethered', art: 'untethered', released: 'Jul 30, 2025', writers: CJ, genre: 'Pop', isrc: 'QZWFE2557262', upc: '199514169041' },
  { title: 'Must Be Nice!', art: 'must-be-nice', released: 'Jun 6, 2025', writers: CJ, genre: 'Pop', isrc: 'QZTAU2537108', upc: '199523771204' },
  { title: 'Wasting Time With You', art: 'wasting-time-with-you', released: 'Apr 9, 2025', writers: CJ, genre: 'Pop', isrc: 'QZK6N2592975', upc: '199341682300' },
  { title: "Sweet Child O' Mine", art: 'sweet-child-o-mine', released: 'Feb 22, 2024', writers: 'W. Axl Rose, Duff McKagan, Steven Adler, Jeffrey Isbell, Saul Hudson', genre: 'Pop', isrc: 'QZDA62417637', upc: '198083488461' },
  { title: 'September', art: 'september', released: 'Sep 12, 2023', writers: 'Albert McKay, Allee Willis, Maurice White', genre: 'Folk', isrc: 'QZTAY2380532', upc: '197953037723' },
  { title: 'You Make My Dreams (Come True)', art: 'you-make-my-dreams-come-true', released: 'Jan 4, 2023', writers: 'Daryl Hall, John Oates, Sara Allen', genre: 'Pop', isrc: 'TCAGR2279911' },
  { title: 'Shadow', art: 'shadow', released: 'Aug 5, 2021', writers: CJ, genre: 'Alternative', isrc: 'QZK6P2168816', upc: '196252496200' },
  { title: 'Broken Glass', art: 'broken-glass', released: 'Oct 16, 2020', writers: 'Jacob Hamilton, Chelsea Hamilton, Micah Dalton', genre: 'Alternative', isrc: 'QZK6F2029067', upc: '195597666187' },
  { title: 'Downtown', art: 'downtown', released: 'Jun 21, 2019', writers: 'Jacob Hamilton', genre: 'Alternative', isrc: 'QZFYX1976675', upc: '193662704215' },
  { title: 'Sweet Sleep', art: 'sweet-sleep', released: 'Mar 22, 2019', writers: 'Chelsea Hamilton, Jacob Hamilton, Derek Haukaas', genre: 'Alternative', isrc: 'USCGJ1939995', upc: '193428809833' },
];

export const ONE_SHEET = 'Wendlo - One Sheet.pdf';

export const fileName = (song: Song, ext: 'wav' | 'jpg') => `Wendlo - ${song.title}.${ext}`;
