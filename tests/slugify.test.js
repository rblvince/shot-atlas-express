import { test } from 'node:test';
import assert from 'node:assert/strict';
import slugify from '../utils/slugify.js';

test('lower-cases and joins words with dashes', () => {
  assert.equal(slugify('Campo e controcampo'), 'campo-e-controcampo');
});

test('drops apostrophes, typographic ones included', () => {
  assert.equal(slugify('Dall’alto'), 'dallalto');
  assert.equal(slugify("Dall'alto"), 'dallalto');
});

test('strips accents and collapses punctuation and spaces', () => {
  assert.equal(slugify('  Perché  —  così!  '), 'perche-cosi');
});

test('every seeded shot gets a distinct slug', async () => {
  const { SHOTS } = await import('../prisma/data/shots.js');
  const slugs = SHOTS.map((shot) => slugify(shot.name));
  assert.equal(new Set(slugs).size, SHOTS.length);
});
