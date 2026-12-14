import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { photoTypes, photoTypePath } from '../data/photo-types';
import { videoTypes, videoTypePath } from '../data/video-types';
import { servicePackages } from '../data/proof';
import { getGuide, guides } from '../data/guides';
import { projectTypes } from '../data/inquiries';
import sitemap from '../app/sitemap';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

type TypePage = (typeof photoTypes)[number] | (typeof videoTypes)[number];
const pageText = (type: TypePage) => [
  type.lead,
  ...type.intro,
  type.uses.heading,
  ...type.uses.items.flatMap((item) => [item.title, item.text]),
  type.approach.heading,
  ...type.approach.paragraphs,
  ...type.deliverables,
  ...type.faqs.flatMap((faq) => [faq.question, faq.answer]),
].join(' ');
const price = (name: string) => servicePackages.find((p) => p.name === name)!.startingAt!.replace(/^From /, '').replace(/ \/ month$/, '');

test('update 9.15: photography type pages for brand, headshots and events', () => {
  assert.deepEqual(photoTypes.map((t) => t.slug), ['brand-photography', 'headshots', 'event-photography']);
  for (const type of photoTypes) {
    assert.ok(type.seoTitle.length <= 46, `${type.slug} title is ${type.seoTitle.length} characters`);
    assert.match(type.seoTitle, /Nashville/);
    assert.ok(type.seoDescription.length <= 155, `${type.slug} description is ${type.seoDescription.length} characters`);
    assert.match(type.h1, /in Nashville$/);
    assert.ok(words(pageText(type)) >= 550, `${type.slug} has only ${words(pageText(type))} words`);
    assert.ok(type.faqs.length >= 4);
    assert.ok(projectTypes.includes(type.inquiry), `${type.slug} inquiry "${type.inquiry}" is not a contact form option`);
    for (const name of type.packages) assert.ok(servicePackages.some((p) => p.name === name), `${type.slug}: no package named ${name}`);
    for (const slug of type.guides) assert.ok(getGuide(slug), `${type.slug}: no guide ${slug}`);
    // The main package's price is quoted on the page.
    assert.ok(pageText(type).includes(price(type.packages[0])), `${type.slug} should quote ${type.packages[0]}`);
  }
});

test('update 9.15: an event video page joins the video types and quotes the event film price', () => {
  const event = videoTypes.find((t) => t.slug === 'event-video');
  assert.ok(event);
  assert.equal(event.packages[0], 'Event Highlight Film');
  assert.ok(pageText(event).includes(price('Event Highlight Film')));
  assert.ok(words(pageText(event)) >= 550);
});

test('update 9.15: no sentence is shared between any photo or video type page', () => {
  const seen = new Map<string, string>();
  for (const type of [...photoTypes, ...videoTypes]) {
    for (const sentence of pageText(type).split(/(?<=[.?!])\s+/).filter((s) => words(s) >= 8)) {
      const other = seen.get(sentence);
      assert.ok(!other || other === type.slug, `"${sentence}" appears on ${other} and ${type.slug}`);
      seen.set(sentence, type.slug);
    }
  }
});

test('update 9.15: photo type pages are routed, linked and in the sitemap', () => {
  const route = read('app', 'services', 'photography', '[type]', 'page.tsx');
  assert.match(route, /dynamicParams = false/);
  assert.match(route, /'@type': 'Service'/);
  assert.match(route, /'@type': 'FAQPage'/);
  assert.match(route, /breadcrumbs\(/);
  assert.match(read('app', 'services', '[slug]', 'page.tsx'), /photoTypes\.map/);
  assert.match(read('app', 'services', 'page.tsx'), /photoTypePath/);
  const urls = sitemap().map((entry) => entry.url);
  for (const path of [...photoTypes.map((t) => photoTypePath(t.slug)), videoTypePath('event-video')]) {
    assert.ok(urls.includes(`https://www.morsemedia.co${path}`), `${path} missing from the sitemap`);
  }
});

test('update 9.15: the matching guides send readers to the new pages', () => {
  const ctaOf = (slug: string) => guides.find((g) => g.slug === slug)!.cta.href;
  assert.equal(ctaOf('headshot-session-guide'), photoTypePath('headshots'));
  assert.equal(ctaOf('event-photography-nashville'), photoTypePath('event-photography'));
  assert.equal(ctaOf('brand-photography-cost-nashville'), photoTypePath('brand-photography'));
  assert.equal(ctaOf('event-videography-nashville'), videoTypePath('event-video'));
});
