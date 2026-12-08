import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { servicePages } from '../data/services';
import { getGuide } from '../data/guides';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');
const page = (slug: string) => servicePages.find((s) => s.slug === slug)!;

test('update 9.11: the video page targets "video production in Nashville"', () => {
  const video = page('video-production');
  assert.equal(video.seoTitle, 'Video Production in Nashville, TN');
  assert.ok(video.seoDescription.length <= 160, `${video.seoDescription.length} chars`);
  assert.match(video.seoDescription, /^Video production in Nashville/);
});

test('update 9.11: photography, video and monthly pages have local copy and guides that exist', () => {
  for (const slug of ['photography', 'video-production', 'monthly-content'] as const) {
    const s = page(slug);
    assert.ok(s.localCopy && s.localCopy.paragraphs.join(' ').split(/\s+/).length >= 90, `${slug} local copy is thin`);
    assert.ok(s.guides && s.guides.length >= 2, slug);
    for (const g of s.guides!) assert.ok(getGuide(g), `${slug} links to missing guide ${g}`);
  }
  const all = servicePages.flatMap((s) => s.localCopy?.paragraphs ?? []);
  assert.equal(new Set(all).size, all.length, 'a paragraph is repeated across service pages');
});

test('update 9.11: prices in the new FAQs and copy match the packages', () => {
  const proof = read('data', 'proof.ts');
  for (const s of servicePages) for (const [price] of JSON.stringify({ l: s.localCopy, f: s.faqs, d: s.seoDescription }).matchAll(/\$\d+(?:,\d{3})*/g)) assert.ok(proof.includes(`From ${price}`), `${s.slug} quotes ${price}`);
});

test('update 9.11: service pages and /real-estate render guide links', () => {
  assert.match(read('app', 'services', '[slug]', 'page.tsx'), /service-guides/);
  assert.match(read('app', 'real-estate', 'page.tsx'), /Guides for agents/);
});
