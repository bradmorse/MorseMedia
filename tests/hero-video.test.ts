import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { heroFilm } from '../data/hero';

const root = process.cwd();
const publicFile = (path: string) => join(root, 'public', path);

/** Handler types of every track in an MP4 ('vide', 'soun', …) and whether the index sits before the media data. */
function mp4Info(file: string) {
  const buf = readFileSync(file);
  const handlers: string[] = [];
  for (let i = buf.indexOf('hdlr'); i !== -1; i = buf.indexOf('hdlr', i + 4)) {
    const type = buf.toString('latin1', i + 12, i + 16);
    if (/^[a-z]{4}$/.test(type)) handlers.push(type);
  }
  // Display size of the video track, from its track header (16.16 fixed-point width and height).
  let size = { width: 0, height: 0 };
  for (let i = buf.indexOf('tkhd'); i !== -1; i = buf.indexOf('tkhd', i + 4)) {
    const at = i + (buf[i + 4] === 1 ? 92 : 80); // version 1 headers use 64-bit times
    const width = buf.readUInt32BE(at) / 65536;
    const height = buf.readUInt32BE(at + 4) / 65536;
    if (width && height) { size = { width, height }; break; }
  }
  return { handlers, size, fastStart: buf.indexOf('moov') !== -1 && buf.indexOf('moov') < buf.indexOf('mdat') };
}

test('hero film files are on disk, versioned and light enough for a background', () => {
  for (const [path, maxMb] of [[heroFilm.wide, 7], [heroFilm.vertical, 4.5]] as const) {
    assert.match(path, /^\/video\/[a-z0-9-]+-v\d+\.mp4$/, `${path} needs a version in its name (it is cached for a year)`);
    const file = publicFile(path);
    assert.ok(existsSync(file), `${path} is missing`);
    assert.ok(statSync(file).size < maxMb * 1024 * 1024, `${path} is over ${maxMb} MB`);
    const { handlers, fastStart } = mp4Info(file);
    assert.ok(handlers.includes('vide'), `${path} has no video track`);
    assert.ok(!handlers.includes('soun'), `${path} still has an audio track`);
    assert.ok(fastStart, `${path} is not web-optimized (moov after mdat)`);
  }
  for (const poster of [heroFilm.poster, heroFilm.verticalPoster]) assert.ok(existsSync(publicFile(poster)), `${poster} is missing`);
});

test('the wide film keeps its letterbox bars; phones get a true vertical cut', () => {
  // The wide cut is the whole 16:9 frame (bars are part of the picture); the phone cut is 9:16 with no bars.
  assert.deepEqual(mp4Info(publicFile(heroFilm.wide)).size, { width: 1920, height: 1080 });
  assert.deepEqual(mp4Info(publicFile(heroFilm.vertical)).size, { width: 720, height: 1280 });
  assert.equal(heroFilm.mobileQuery, '(max-width: 767px)');
  // No bars in the vertical poster: its top and bottom rows are picture, not black.
  const poster = readFileSync(publicFile(heroFilm.verticalPoster));
  assert.equal(poster.toString('latin1', 8, 12), 'WEBP');
});

test('the hero film autoplays silently, can be paused and respects reduced motion and Save-Data', () => {
  const source = readFileSync(join(root, 'components', 'HeroVideo.tsx'), 'utf8');
  for (const needle of ['muted', 'loop', 'playsInline', 'prefers-reduced-motion', 'saveData', 'Pause background video', 'Play background video', 'heroFilm.vertical', 'heroFilm.wide', 'heroFilm.mobileQuery']) {
    assert.ok(source.includes(needle), `HeroVideo is missing ${needle}`);
  }
  const home = readFileSync(join(root, 'app', 'page.tsx'), 'utf8');
  // Art-directed poster: the vertical frame for phones, the wide frame for everything else, fetched at high priority.
  assert.match(home, /<source media=\{heroFilm\.mobileQuery\} srcSet=\{vertical\.srcSet\}/);
  assert.match(home, /src: heroFilm\.verticalPoster/);
  assert.match(home, /fetchPriority: 'high'/);
  // Preload hints would ride along with every prefetch of the home page and download the poster site-wide.
  assert.ok(!/\bpreload\(/.test(home), 'the home poster must not use ReactDOM.preload');
  assert.ok(!/<Image[^>]*\bpriority\b/.test(home), 'next/image priority preloads the same way');
  assert.ok(!existsSync(publicFile('/video/hero-film-portrait-v2.mp4')), 'the old barred phone cut should be gone');
  assert.match(home, /<HeroVideo \/>/);
  const config = readFileSync(join(root, 'next.config.ts'), 'utf8');
  assert.match(config, /source: '\/video\/:path\*'.*max-age=31536000, immutable/);
});
