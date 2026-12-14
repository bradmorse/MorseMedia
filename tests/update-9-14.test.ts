import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { lowestStartingAt, servicePackages, websiteCarePlan } from '../data/proof';
import { projectTypes } from '../data/inquiries';
import { servicePages, servicePath } from '../data/services';
import { websiteConceptPhone, websiteConcepts } from '../data/website-concepts';
import { blurPlaceholders } from '../data/blur-placeholders';
import { getGuide } from '../data/guides';
import sitemap from '../app/sitemap';

const root = process.cwd();
const read = (...parts: string[]) => readFileSync(join(root, ...parts), 'utf8');
const websites = servicePages.find((s) => s.slug === 'websites')!;

test('update 9.14: the websites service exists with a contact type, SEO copy and FAQs', () => {
  assert.ok(websites, 'websites service page');
  assert.equal(servicePath('websites'), '/services/websites');
  assert.ok(projectTypes.includes(websites.type), websites.type);
  assert.ok(websites.seoTitle.length <= 46 && /Nashville/.test(websites.seoTitle));
  assert.ok(websites.seoDescription.length >= 110 && websites.seoDescription.length <= 160, String(websites.seoDescription.length));
  assert.ok(websites.faqs && websites.faqs.length >= 5);
  assert.ok(websites.localCopy && websites.localCopy.paragraphs.join(' ').split(/\s+/).length >= 120);
  for (const g of websites.guides ?? []) assert.ok(getGuide(g), g);
});

test('update 9.14: three website packages, from $950, plus a care plan', () => {
  const pkgs = servicePackages.filter((p) => p.service === 'websites');
  assert.deepEqual(pkgs.map((p) => p.startingAt), ['From $950', 'From $1,800', 'From $2,600']);
  for (const p of pkgs) assert.equal(p.inquiry, 'Website');
  assert.equal(lowestStartingAt('websites'), 'From $950');
  assert.equal(servicePackages.length % 3, 0, 'the /services package grid stays three per row');
  assert.match(websiteCarePlan.startingAt, /^From \$75 \/ month$/);
});

test('update 9.14: every price quoted in the websites copy is a published price', () => {
  const published = [...servicePackages.map((p) => p.startingAt ?? ''), websiteCarePlan.startingAt].join(' ');
  const copy = JSON.stringify({ d: websites.seoDescription, f: websites.faqs, l: websites.localCopy });
  for (const [price] of copy.matchAll(/\$\d+(?:,\d{3})*/g)) assert.ok(published.includes(`From ${price}`), price);
});

test('update 9.14: concept designs are fictional, labeled and have images and placeholders', () => {
  assert.equal(websiteConcepts.length, 3);
  for (const c of [...websiteConcepts, websiteConceptPhone]) {
    assert.ok(existsSync(join(root, 'public', c.src)), c.src);
    assert.ok(blurPlaceholders[c.src], `blur for ${c.src}`);
    assert.ok(c.alt.length > 60, c.src);
  }
  const page = read('app', 'services', '[slug]', 'page.tsx');
  assert.match(page, /Concept designs/);
  assert.match(page, /made-up businesses/);
  assert.match(page, /· concept/);
});

test('update 9.14: no invented proof on the websites page', () => {
  const text = JSON.stringify(websites) + read('data', 'website-concepts.ts');
  assert.doesNotMatch(text, /testimonial|"[^"]*" ?— ?[A-Z][a-z]+ [A-Z]|clients say|award/i);
});

test('update 9.14: websites are linked from the home page, /services and the sitemap', () => {
  assert.match(read('app', 'page.tsx'), /href="\/services\/websites"/);
  assert.match(read('app', 'page.tsx'), /filter\(\(page\) => page\.slug in cardCopy\)/);
  assert.match(read('app', 'services', 'page.tsx'), /id: 'websites'/);
  const entries = sitemap();
  const entry = entries.find((e) => e.url === 'https://www.morsemedia.co/services/websites');
  assert.ok(entry, 'sitemap entry');
  assert.equal((entry!.images ?? []).length, 4);
});
