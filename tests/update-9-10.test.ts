import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { realEstateTowns, realEstateTownForArea } from '../data/real-estate-towns';
import { areas } from '../data/areas';
import { getGuide } from '../data/guides';
import sitemap from '../app/sitemap';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');
const words = (t: (typeof realEstateTowns)[number]) => [t.lead, ...t.intro, ...t.homeTypes.flatMap((h) => [h.name, h.detail]), ...t.tips.flatMap((x) => [x.title, x.detail]), ...t.faqs.flatMap((f) => [f.question, f.answer])].join(' ').split(/\s+/).length;

test('update 9.10: five area real estate pages with unique slugs, titles and descriptions', () => {
  assert.equal(realEstateTowns.length, 5);
  for (const key of ['slug', 'title', 'description', 'h1', 'lead'] as const) assert.equal(new Set(realEstateTowns.map((t) => t[key])).size, realEstateTowns.length, key);
  for (const t of realEstateTowns) {
    assert.ok(t.title.length <= 46, `${t.slug} title is ${t.title.length} chars`);
    assert.ok(t.description.length >= 120 && t.description.length <= 200, `${t.slug} description is ${t.description.length} chars`);
    assert.notEqual(t.slug, 'listing-photo-checklist');
    assert.ok(t.homeTypes.length >= 4 && t.tips.length >= 3 && t.faqs.length >= 3);
    assert.ok(words(t) >= 450, `${t.slug} has only ${words(t)} words`);
  }
});

test('update 9.10: pages are not copies of each other', () => {
  const sentences = new Map<string, string>();
  for (const t of realEstateTowns) {
    for (const s of [...t.intro, ...t.homeTypes.map((h) => h.detail), ...t.tips.map((x) => x.detail)]) {
      assert.ok(!sentences.has(s), `"${s.slice(0, 50)}…" appears on ${sentences.get(s)} and ${t.slug}`);
      sentences.set(s, t.slug);
    }
  }
});

test('update 9.10: area links and guides resolve', () => {
  for (const t of realEstateTowns) {
    if (t.areaSlug) assert.ok(areas.some((a) => a.slug === t.areaSlug), t.areaSlug);
    for (const g of t.guides) assert.ok(getGuide(g), g);
  }
  for (const area of areas.filter((a) => a.focus.some((f) => f.service === 'real-estate'))) assert.ok(realEstateTownForArea(area.slug), `${area.slug} has no real estate page`);
});

test('update 9.10: prices on the pages match the published packages', () => {
  const proof = read('data', 'proof.ts');
  for (const t of realEstateTowns) for (const [price] of JSON.stringify(t).matchAll(/\$\d+(?:,\d{3})*/g)) assert.ok(proof.includes(`From ${price}`), `${t.slug} quotes ${price}`);
});

test('update 9.10: linked from /real-estate and listed in the sitemap', () => {
  assert.match(read('app', 'real-estate', 'page.tsx'), /realEstateTowns\.map/);
  assert.match(read('app', 'areas', '[slug]', 'page.tsx'), /realEstateTownForArea/);
  const urls = sitemap().map((e) => e.url);
  for (const t of realEstateTowns) assert.ok(urls.includes(`https://www.morsemedia.co/real-estate/${t.slug}`), t.slug);
});
