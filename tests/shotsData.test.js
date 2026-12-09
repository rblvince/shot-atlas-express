import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FAMILIES, SHOTS } from '../prisma/data/shots.js';
import { EQUIPMENT } from '../utils/parseShotQuery.js';
import parseShotBody from '../utils/parseShotBody.js';
import slugify from '../utils/slugify.js';

const EXPECTED_PER_FAMILY = { Inquadratura: 12, Angolo: 8, Movimento: 12, Montaggio: 10, Luce: 8 };

test('the atlas holds all 50 shots, split by family as planned', () => {
  assert.equal(SHOTS.length, 50);
  const perFamily = Object.fromEntries(FAMILIES.map(({ name }) => [name, 0]));
  for (const { family } of SHOTS) perFamily[family] += 1;
  assert.deepEqual(perFamily, EXPECTED_PER_FAMILY);
});

test('shot names and their frame slugs are unique', () => {
  assert.equal(new Set(SHOTS.map((s) => s.name)).size, SHOTS.length);
  assert.equal(new Set(SHOTS.map((s) => slugify(s.name))).size, SHOTS.length);
});

test('every shot passes the same validation as the API', () => {
  for (const { family, ...shot } of SHOTS) {
    const { error } = parseShotBody({ ...shot, familyId: 1 });
    assert.equal(error, undefined, `${shot.name}: ${error}`);
    assert.ok(EQUIPMENT.includes(shot.equipment), `${shot.name}: equipment`);
  }
});

test('the shots of a family are listed together, in atlas order', () => {
  const order = SHOTS.map((s) => s.family).filter((f, i, all) => f !== all[i - 1]);
  assert.deepEqual(order, FAMILIES.map((f) => f.name));
});

test('every shot credits its CC0 frame photo', async () => {
  const { FRAME_CREDITS } = await import('../prisma/data/frameCredits.js');
  for (const shot of SHOTS) {
    const credit = FRAME_CREDITS[slugify(shot.name)];
    assert.ok(credit, `missing credit for ${shot.name}`);
    assert.match(credit, /CC0/);
    assert.ok(credit.length <= 255);
  }
});
