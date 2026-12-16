import { videoTypes, videoTypePath } from '../data/video-types';
import { photoTypes, photoTypePath } from '../data/photo-types';
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { guides, getGuide, readingMinutes } from '../data/guides';
import { blurPlaceholders } from '../data/blur-placeholders';
import { servicePages } from '../data/services';
import sitemap from '../app/sitemap';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');
const knownPaths = new Set(['/', '/real-estate', '/real-estate/listing-photo-checklist', '/portfolio/real-estate', '/guides', '/about', '/contact', ...servicePages.map((s) => `/services/${s.slug}`), ...videoTypes.map((t) => videoTypePath(t.slug)), ...photoTypes.map((t) => photoTypePath(t.slug))]);
const pathOf = (href: string) => href.split(/[?#]/)[0];

test('update 9.9: at least eight guides with unique slugs, titles and descriptions', () => {
  assert.ok(guides.length >= 8);
  for (const key of ['slug', 'title', 'description'] as const) assert.equal(new Set(guides.map((g) => g[key])).size, guides.length, key);
  for (const g of guides) {
    assert.match(g.slug, /^[a-z0-9-]+$/);
    assert.ok(g.title.length <= 70, `${g.slug} title is ${g.title.length} chars`);
    assert.ok(g.description.length >= 120 && g.description.length <= 260, `${g.slug} description length ${g.description.length}`);
    assert.ok(readingMinutes(g) >= 3, `${g.slug} is too thin`);
    assert.ok(g.sections.length >= 4);
  }
});

test('update 9.9: every image exists with a blur placeholder, and no article repeats its lead image', () => {
  for (const g of guides) {
    const images = [g.image, ...g.sections.map((s) => s.image)].filter(Boolean);
    for (const image of images) {
      assert.ok(existsSync(join(process.cwd(), 'public', image!.src)), image!.src);
      assert.ok(blurPlaceholders[image!.src], `${image!.src} has no blur placeholder`);
    }
    const inSections = g.sections.map((s) => s.image?.src).filter(Boolean);
    assert.equal(new Set(inSections).size, inSections.length, `${g.slug} repeats an image`);
  }
});

test('update 9.9: links go to real pages and related guides exist', () => {
  for (const g of guides) {
    const text = [g.lead, ...g.sections.flatMap((s) => [...(s.paragraphs ?? []), ...(s.list ?? [])]), ...(g.faqs ?? []).map((f) => f.answer)].join(' ');
    for (const [, href] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (href.startsWith('/guides/')) assert.ok(getGuide(href.slice(8)), href);
      else assert.ok(knownPaths.has(pathOf(href)), `${g.slug} links to unknown ${href}`);
    }
    assert.ok(knownPaths.has(pathOf(g.cta.href)), g.cta.href);
    if (g.cta.secondary) assert.ok(knownPaths.has(pathOf(g.cta.secondary.href)), g.cta.secondary.href);
    for (const slug of g.related) assert.ok(getGuide(slug) && slug !== g.slug, slug);
  }
});

test('update 9.9: prices quoted in guides match the published packages', () => {
  const proof = read('data', 'proof.ts');
  for (const g of guides) {
    const text = JSON.stringify(g);
    for (const [price] of text.matchAll(/\$\d+(?:,\d{3})*/g)) {
      if (/^\$(125|150|180|230|250|1,000,000)$/.test(price)) continue; // Metro permit fees and insurance minimum (9.16 video locations guide)
      assert.ok(proof.includes(`From ${price}`), `${g.slug} quotes ${price}, which is not a package price`);
    }
  }
});

test('update 9.9: guides are linked from the footer only, and listed in the sitemap', () => {
  const chrome = read('components', 'SiteChrome.tsx');
  assert.match(chrome, /href="\/guides">Guides<\/Link>/);
  const urls = sitemap().map((e) => e.url);
  assert.ok(urls.includes('https://www.morsemedia.co/guides'));
  for (const g of guides) assert.ok(urls.includes(`https://www.morsemedia.co/guides/${g.slug}`), g.slug);
});
