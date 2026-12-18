import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { business } from '../data/business';

// Update 9.18: hello@morsemedia.co has no mailbox in Titan, so mail to it bounced (Dec 18, 2026).
// The site shows the real mailbox, brad@morsemedia.co, everywhere.
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

test('the site shows brad@morsemedia.co, never the bouncing hello@ address', () => {
  assert.equal(business.email, 'brad@morsemedia.co');
  const offenders = ['app', 'components', 'data', 'lib']
    .flatMap((dir) => files(join(process.cwd(), dir)))
    .filter((file) => /\.(tsx?|css|mjs)$/.test(file) && readFileSync(file, 'utf8').includes('hello@morsemedia.co'));
  assert.deepEqual(offenders, []);
});
