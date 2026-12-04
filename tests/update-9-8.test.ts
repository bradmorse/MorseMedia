import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { nashvillePhotos } from '../data/nashville';
import { blurPlaceholders } from '../data/blur-placeholders';
import { portfolioMosaic } from '../data/showcase';
import { areas } from '../data/areas';
import sitemap from '../app/sitemap';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');

test('update 9.8: three Nashville photos, skyline first, each with a file, blur preview and alt text', () => {
  assert.deepEqual(nashvillePhotos.map((photo) => photo.slug), ['nashville-skyline-from-the-bridge', 'parthenon-in-autumn', 'tower-through-the-leaves']);
  for (const photo of nashvillePhotos) {
    const file = join(process.cwd(), 'public', photo.image);
    assert.ok(existsSync(file), `${photo.image} is missing`);
    assert.ok(statSync(file).size < 450_000, `${photo.image} should be a web copy`);
    assert.ok(blurPlaceholders[photo.image], `${photo.image} has no blur placeholder`);
    assert.ok(photo.alt.length > 30);
    assert.equal(Math.max(photo.width, photo.height), 2048);
  }
});

test('update 9.8: the home page shows the Nashville band right after the hero facts, before the services', () => {
  const page = read('app', 'page.tsx');
  const band = page.indexOf('<NashvilleBand');
  assert.ok(band > page.indexOf('className="home-proof"'));
  assert.ok(band < page.indexOf('className="studio-section"'));
});

test('update 9.8: the portfolio leads with Nashville (header tile and the band before the listings)', () => {
  assert.equal(portfolioMosaic[0].src, '/images/photos/tower-through-the-leaves.webp');
  assert.equal(portfolioMosaic[0].href, '#nashville');
  const page = read('app', 'portfolio', 'page.tsx');
  assert.ok(page.indexOf('<NashvilleBand') < page.indexOf('<ListingCards'));
});

test('update 9.8: Downtown & Midtown uses the skyline photo', () => {
  assert.equal(areas.find((area) => area.slug === 'downtown-midtown')?.image, '/images/photos/nashville-skyline-from-the-bridge.webp');
});

test('update 9.8: the sitemap lists the Nashville photos on the home page and portfolio', () => {
  const entries = sitemap();
  for (const url of ['https://www.morsemedia.co', 'https://www.morsemedia.co/', 'https://www.morsemedia.co/portfolio']) {
    const entry = entries.find((item) => item.url === url);
    if (!entry) continue;
    assert.ok(entry.images?.includes('https://www.morsemedia.co/images/photos/parthenon-in-autumn.webp'), url);
  }
  assert.ok(entries.some((item) => item.images?.includes('https://www.morsemedia.co/images/photos/nashville-skyline-from-the-bridge.webp')));
});
