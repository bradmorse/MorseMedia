import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { loveTakesMiles, videoObjectSchema, videoWork } from '../data/video-work';
import { blurPlaceholders } from '../data/blur-placeholders';
import sitemap from '../app/sitemap';

const root = process.cwd();
const read = (...parts: string[]) => readFileSync(join(root, ...parts), 'utf8');

/** Video track size, length and faststart flag from the MP4 headers. */
function mp4Info(file: string) {
  const buf = readFileSync(file);
  const handlers: string[] = [];
  for (let i = buf.indexOf('hdlr'); i !== -1; i = buf.indexOf('hdlr', i + 4)) {
    const type = buf.toString('latin1', i + 12, i + 16);
    if (/^[a-z]{4}$/.test(type)) handlers.push(type);
  }
  let size = { width: 0, height: 0 };
  for (let i = buf.indexOf('tkhd'); i !== -1; i = buf.indexOf('tkhd', i + 4)) {
    const at = i + (buf[i + 4] === 1 ? 92 : 80);
    const width = buf.readUInt32BE(at) / 65536;
    const height = buf.readUInt32BE(at + 4) / 65536;
    if (width && height) { size = { width, height }; break; }
  }
  const mvhd = buf.indexOf('mvhd');
  const v1 = buf[mvhd + 4] === 1;
  const timescale = buf.readUInt32BE(mvhd + (v1 ? 24 : 16));
  const duration = v1 ? Number(buf.readBigUInt64BE(mvhd + 28)) : buf.readUInt32BE(mvhd + 20);
  return { handlers, size, seconds: duration / timescale, fastStart: buf.indexOf('moov') < buf.indexOf('mdat') };
}

test('Love Takes Miles: a versioned, web-optimized 4:3 cut with sound, under 25 MB', () => {
  const { video } = loveTakesMiles;
  assert.equal(video.src, '/video/love-takes-miles-v1.mp4');
  const file = join(root, 'public', video.src);
  assert.ok(existsSync(file), `${video.src} is missing`);
  assert.ok(statSync(file).size < 25 * 1024 * 1024, 'film is over 25 MB');
  const info = mp4Info(file);
  assert.deepEqual(info.size, { width: video.width, height: video.height });
  assert.equal(video.width / video.height, 4 / 3, 'the side bars are cropped off');
  assert.ok(Math.abs(info.seconds - video.duration) < 0.5, `duration ${info.seconds} vs ${video.duration}`);
  assert.ok(info.handlers.includes('soun'), 'the film keeps its sound');
  assert.notEqual(video.hasSound, false);
  assert.ok(info.fastStart, 'moov atom must come first so it starts streaming at once');
  assert.ok(existsSync(join(root, 'public', video.poster)), `${video.poster} is missing`);
  assert.ok(blurPlaceholders[video.poster], 'poster needs a blur placeholder');
});

test('the film leads the video page and is described for video search', () => {
  assert.equal(videoWork[0], loveTakesMiles);
  assert.equal(videoWork.filter((work) => work.featured).length, 1);
  const schema = videoObjectSchema(loveTakesMiles);
  assert.equal(schema.duration, 'PT1M21S');
  assert.equal(schema.contentUrl, 'https://www.morsemedia.co/video/love-takes-miles-v1.mp4');
  const entries = sitemap();
  const portfolio = entries.find((e) => e.url === 'https://www.morsemedia.co/portfolio');
  assert.equal(portfolio?.videos?.[0]?.title, 'Love Takes Miles');
  const videoPage = entries.find((e) => e.url.endsWith('/services/video-production'));
  assert.equal(videoPage?.videos?.[0]?.title, 'Love Takes Miles');
});

test('the portfolio opens with the film, and players keep each video\'s own shape', () => {
  const page = read('app', 'portfolio', 'page.tsx');
  assert.match(page, /id="film"/);
  assert.match(page, /videoObjectSchema\(loveTakesMiles\)/);
  assert.ok(page.indexOf('id="film"') < page.indexOf('<NashvilleBand'), 'film comes right after the intro');
  assert.match(read('components', 'ListingVideo.tsx'), /aspectRatio: `\$\{video\.width\} \/ \$\{video\.height\}`/);
});
