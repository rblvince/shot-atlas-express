import { test } from 'node:test';
import assert from 'node:assert/strict';
import parseShotBody from '../utils/parseShotBody.js';

const valid = {
  name: '  Piano sequenza ',
  description: 'Una sola ripresa lunga, senza tagli.',
  emotion: 'Tensione continua.',
  phoneTip: 'Cammina piano e tieni il telefono a due mani.',
  equipment: 'gimbal',
  familyId: 3,
};

test('full body: trims strings, upper-cases equipment, keeps familyId', () => {
  const { error, data } = parseShotBody(valid);
  assert.equal(error, undefined);
  assert.equal(data.name, 'Piano sequenza');
  assert.equal(data.equipment, 'GIMBAL');
  assert.equal(data.familyId, 3);
});

test('full body: equipment and frame are optional', () => {
  const { equipment, ...rest } = valid;
  const { error, data } = parseShotBody(rest);
  assert.equal(error, undefined);
  assert.equal(data.equipment, undefined);
});

test('full body: a missing required field is an error', () => {
  const { phoneTip, ...rest } = valid;
  assert.equal(parseShotBody(rest).error, 'Invalid phoneTip');
});

test('rejects blank strings, too-long names and wrong types', () => {
  assert.equal(parseShotBody({ ...valid, name: '   ' }).error, 'Invalid name');
  assert.equal(parseShotBody({ ...valid, name: 'x'.repeat(81) }).error, 'Invalid name');
  assert.equal(parseShotBody({ ...valid, emotion: 42 }).error, 'Invalid emotion');
});

test('rejects unknown equipment and non-integer familyId', () => {
  assert.equal(parseShotBody({ ...valid, equipment: 'crane' }).error, 'Invalid equipment');
  assert.equal(parseShotBody({ ...valid, familyId: '3' }).error, 'Invalid familyId');
  assert.equal(parseShotBody({ ...valid, familyId: 0 }).error, 'Invalid familyId');
});

test('frame accepts a string path or null', () => {
  assert.equal(parseShotBody({ ...valid, frame: '/frames/1.png' }).data.frame, '/frames/1.png');
  assert.equal(parseShotBody({ ...valid, frame: null }).data.frame, null);
  assert.equal(parseShotBody({ ...valid, frame: 7 }).error, 'Invalid frame');
});

test('partial body: only the fields sent are validated and returned', () => {
  const { error, data } = parseShotBody({ emotion: ' Calma ' }, { partial: true });
  assert.equal(error, undefined);
  assert.deepEqual(data, { emotion: 'Calma' });
});

test('partial body: an empty body is an error', () => {
  assert.equal(parseShotBody({}, { partial: true }).error, 'Nothing to update');
});

test('unknown fields are ignored, a missing body is an error', () => {
  const { data } = parseShotBody({ ...valid, id: 99, createdAt: 'x' });
  assert.equal(data.id, undefined);
  assert.equal(parseShotBody(undefined).error, 'Invalid body');
});

test('frameCredit accepts a short string or null', () => {
  const credit = 'Matheus Bertelli · StockSnap · CC0';
  assert.equal(parseShotBody({ ...valid, frameCredit: ` ${credit} ` }).data.frameCredit, credit);
  assert.equal(parseShotBody({ ...valid, frameCredit: null }).data.frameCredit, null);
  assert.equal(parseShotBody({ ...valid, frameCredit: 'x'.repeat(256) }).error, 'Invalid frameCredit');
  assert.equal(parseShotBody({ ...valid, frameCredit: 3 }).error, 'Invalid frameCredit');
});

test('partial body: frameCredit alone is a valid update', () => {
  assert.deepEqual(parseShotBody({ frameCredit: null }, { partial: true }).data, { frameCredit: null });
});
