import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { videoTypes, videoTypePath } from '../data/video-types';
import { videoWork } from '../data/video-work';
import { servicePackages } from '../data/proof';
import { getGuide } from '../data/guides';
import { projectTypes } from '../data/inquiries';
import { servicePages } from '../data/services';
import sitemap from '../app/sitemap';

const root = process.cwd();
const read = (...parts: string[]) => readFileSync(join(root, ...parts), 'utf8');
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

const pageText = (type: (typeof videoTypes)[number]) => [
  type.lead,
  ...type.intro,
  type.uses.heading,
  ...type.uses.items.flatMap((item) => [item.title, item.text]),
  type.approach.heading,
  ...type.approach.paragraphs,
  ...type.deliverables,
  ...type.faqs.flatMap((faq) => [faq.question, faq.answer]),
].join(' ');

test('video type pages: one each for corporate, commercial and social media video', () => {
  assert.deepEqual(videoTypes.map((t) => t.slug), ['corporate-video', 'commercial-video', 'social-media-video', 'event-video']);
  for (const type of videoTypes) {
    assert.ok(type.seoTitle.length <= 46, `${type.slug} title is ${type.seoTitle.length} characters`);
    assert.match(type.seoTitle, /Nashville/);
    assert.ok(type.seoDescription.length <= 155, `${type.slug} description is ${type.seoDescription.length} characters`);
    assert.match(type.h1, /in Nashville$/);
    assert.ok(words(pageText(type)) >= 550, `${type.slug} has only ${words(pageText(type))} words`);
    assert.ok(type.faqs.length >= 4);
    assert.ok(projectTypes.includes(type.inquiry), `${type.slug} inquiry "${type.inquiry}" is not a contact form option`);
    for (const name of type.packages) assert.ok(servicePackages.some((p) => p.name === name), `${type.slug}: no package named ${name}`);
    for (const slug of type.guides) assert.ok(getGuide(slug), `${type.slug}: no guide ${slug}`);
  }
});

test('video type pages do not repeat each other', () => {
  const sentences = new Map<string, string>();
  for (const type of videoTypes) {
    for (const sentence of pageText(type).split(/(?<=[.?!])\s+/).filter((s) => words(s) >= 8)) {
      const other = sentences.get(sentence);
      assert.ok(!other || other === type.slug, `"${sentence}" appears on ${other} and ${type.slug}`);
      sentences.set(sentence, type.slug);
    }
  }
});

test('prices on the video type pages match the packages', () => {
  const short = servicePackages.find((p) => p.name === 'Short-Form Video')!.startingAt!;
  const film = servicePackages.find((p) => p.name === 'Commercial & Brand Film')!.startingAt!;
  const monthly = servicePackages.find((p) => p.name === 'Monthly Photo & Video')!.startingAt!;
  const price = (label: string) => label.replace(/^From /, '').replace(/ \/ month$/, '');
  for (const type of videoTypes) assert.ok(pageText(type).includes(price(short)), `${type.slug} should quote ${short}`);
  assert.ok(pageText(videoTypes[0]).includes(price(film)));
  assert.ok(pageText(videoTypes[1]).includes(price(film)));
  assert.ok(pageText(videoTypes[2]).includes(price(monthly)));
});

test('video type pages are routed, linked from the video page and /services, and in the sitemap', () => {
  const route = read('app', 'services', 'video-production', '[type]', 'page.tsx');
  assert.match(route, /dynamicParams = false/);
  assert.match(route, /'@type': 'Service'/);
  assert.match(route, /'@type': 'FAQPage'/);
  assert.match(route, /breadcrumbs\(/);
  const service = read('app', 'services', '[slug]', 'page.tsx');
  assert.match(service, /videoTypes\.map/);
  assert.match(read('app', 'services', 'page.tsx'), /videoTypePath/);
  const urls = sitemap().map((entry) => entry.url);
  for (const type of videoTypes) assert.ok(urls.includes(`https://www.morsemedia.co${videoTypePath(type.slug)}`), `${type.slug} missing from the sitemap`);
});

test('the video page shows real video work, described for video search', () => {
  assert.ok(videoWork.length >= 2);
  for (const work of videoWork) {
    assert.ok(existsSync(join(root, 'public', work.video.src)), `${work.video.src} is missing`);
    assert.ok(existsSync(join(root, 'public', work.video.poster)), `${work.video.poster} is missing`);
    assert.ok(work.video.description.length > 40);
  }
  const service = read('app', 'services', '[slug]', 'page.tsx');
  // Update 9.17: the VideoObject schema is built by videoObjectSchema() in data/video-work.ts.
  assert.match(service, /videoWork\.map\(videoObjectSchema\)/);
  assert.match(read('data', 'video-work.ts'), /'@type': 'VideoObject'/);
  assert.match(service, /<ListingVideo /);
  const entry = sitemap().find((e) => e.url.endsWith('/services/video-production'));
  assert.equal(entry?.videos?.length, videoWork.length);
  // The silent short film doesn't promise sound on its play button.
  assert.match(read('components', 'ListingVideo.tsx'), /hasSound === false/);
});

test('the photography page targets commercial photography searches', () => {
  const photo = servicePages.find((p) => p.slug === 'photography')!;
  assert.equal(photo.seoTitle, 'Commercial & Brand Photographer in Nashville');
  assert.match(photo.h1, /^Commercial/);
  assert.match(photo.seoDescription, /^Commercial/);
  assert.ok(photo.seoDescription.length <= 155);
});

test('long guide titles drop the brand suffix so they fit in search results', () => {
  const guide = read('app', 'guides', '[slug]', 'page.tsx');
  assert.match(guide, /title: \{ absolute: guide\.title \}/);
  assert.match(guide, /\.length <= 60/);
});

test('Bradley Morse is one Person entity, linked from the business and every guide', () => {
  const layout = read('app', 'layout.tsx');
  assert.match(layout, /'@type': 'Person',\s*'@id': `\$\{siteUrl\}\/#bradley-morse`/);
  assert.match(layout, /founder: \{ '@id': `\$\{siteUrl\}\/#bradley-morse` \}/);
  assert.match(read('app', 'guides', '[slug]', 'page.tsx'), /'@id': `\$\{siteUrl\}\/#bradley-morse`/);
});

test('phones get a call / quote bar, except where it would repeat the page', () => {
  const bar = read('components', 'MobileActionBar.tsx');
  assert.match(bar, /business\.phoneHref/);
  assert.match(bar, /hiddenOn = \['\/contact', '\/checkout'\]/);
  assert.match(bar, /inert=\{!visible\}/);
  assert.match(read('app', 'layout.tsx'), /<MobileActionBar \/>/);
  const css = read('app', 'refinements.css');
  assert.match(css, /\.mobile-action-bar \{ display: none; \}/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
});

test('the home page offers the phone number beside the email', () => {
  assert.match(read('app', 'page.tsx'), /href=\{business\.phoneHref\}>\{business\.phone\}<\/a>/);
});
