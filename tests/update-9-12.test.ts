import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { business } from '../data/business';
import { getGuide } from '../data/guides';
import { servicePages } from '../data/services';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');

test('update 9.12: phone number matches the Google Business Profile and is on the site', () => {
  assert.equal(business.phone, '(603) 393-0517');
  assert.equal(business.phoneHref, 'tel:+16033930517');
  assert.match(read('app', 'layout.tsx'), /telephone: business\.phone/);
  assert.match(read('components', 'SiteChrome.tsx'), /business\.phoneHref/);
  assert.match(read('app', 'contact', 'page.tsx'), /business\.phoneHref/);
});

test('update 9.12: three new guides exist and are linked from the service pages', () => {
  for (const slug of ['event-videography-nashville', 'event-photography-nashville', 'brand-photography-cost-nashville']) assert.ok(getGuide(slug), slug);
  const bySlug = Object.fromEntries(servicePages.map((s) => [s.slug, s]));
  assert.ok(bySlug['photography'].guides?.includes('brand-photography-cost-nashville'));
  assert.ok(bySlug['photography'].guides?.includes('event-photography-nashville'));
  assert.ok(bySlug['video-production'].guides?.includes('event-videography-nashville'));
});
