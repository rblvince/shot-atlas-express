import { test } from 'node:test';
import assert from 'node:assert/strict';
import readTrustProxy from '../utils/readTrustProxy.js';

test('trusts no proxy when TRUST_PROXY is missing: in local dev clients connect directly', () => {
  assert.equal(readTrustProxy({}), false);
});

test('an empty value counts as missing', () => {
  assert.equal(readTrustProxy({ TRUST_PROXY: '  ' }), false);
});

test('reads the number of proxy hops in front of the app', () => {
  assert.equal(readTrustProxy({ TRUST_PROXY: '1' }), 1);
  assert.equal(readTrustProxy({ TRUST_PROXY: '0' }), 0);
});

for (const value of ['true', '-1', '1.5', 'loopback', 'abc']) {
  test(`refuses "${value}": only a hop count, so a client cannot fake its IP`, () => {
    assert.throws(() => readTrustProxy({ TRUST_PROXY: value }), /TRUST_PROXY must be a whole number of hops/);
  });
}
