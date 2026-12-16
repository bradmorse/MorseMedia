import test from 'node:test';
import assert from 'node:assert/strict';
import { getGuide } from '../data/guides';
import { getVideoType } from '../data/video-types';
import { areas } from '../data/areas';
import sitemap from '../app/sitemap';

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

test('update 9.16: Nashville video locations guide', () => {
  const g = getGuide('nashville-video-locations');
  assert.ok(g, 'guide exists');
  assert.ok(g!.title.length <= 60, `title is ${g!.title.length} characters`);
  const text = [g!.lead, ...g!.sections.flatMap((s) => [...(s.paragraphs ?? []), ...(s.list ?? [])]), ...(g!.faqs ?? []).flatMap((f) => [f.question, f.answer])].join(' ');
  assert.ok(words(text) >= 900, `only ${words(text)} words`);
  // Permit facts carry their date and their sources.
  assert.match(text, /As of December 2026/);
  assert.match(text, /\$230/);
  assert.ok((g!.sources ?? []).some((s) => s.url.includes('office-entertainment/permits')));
  for (const slug of g!.related) assert.ok(getGuide(slug), slug);
});

test('update 9.16: the new guide is linked from related pages and the sitemap', () => {
  assert.ok(getGuide('nashville-photo-spots')!.related.includes('nashville-video-locations'));
  assert.ok(getGuide('short-form-video-for-local-business')!.related.includes('nashville-video-locations'));
  assert.ok(getVideoType('social-media-video')!.guides.includes('nashville-video-locations'));
  assert.ok(sitemap().some((e) => e.url === 'https://www.morsemedia.co/guides/nashville-video-locations'));
});

test('update 9.16: Franklin & Brentwood area page targets commercial photography', () => {
  const a = areas.find((x) => x.slug === 'franklin-brentwood')!;
  assert.match(a.title, /Commercial Photographer/);
  assert.ok(a.title.length <= 46);
});
