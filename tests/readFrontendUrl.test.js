import { test } from 'node:test';
import assert from 'node:assert/strict';
import readFrontendUrl from '../utils/readFrontendUrl.js';

test('returns the frontend origin from the environment', () => {
  assert.equal(readFrontendUrl({ FRONTEND_URL: 'http://localhost:5173' }), 'http://localhost:5173');
});

test('fails fast, naming the key, when FRONTEND_URL is missing', () => {
  assert.throws(() => readFrontendUrl({}), /FRONTEND_URL/);
});

test('refuses a trailing slash: CORS compares the origin exactly', () => {
  assert.throws(() => readFrontendUrl({ FRONTEND_URL: 'http://localhost:5173/' }), /trailing slash/);
});

for (const value of ['localhost:5173', 'ftp://localhost:5173', 'http://localhost:5173/api', 'http://localhost:5173?x=1', 'http://localhost:5173#top']) {
  test(`refuses "${value}": not an http(s) origin`, () => {
    assert.throws(() => readFrontendUrl({ FRONTEND_URL: value }), /must be an http\(s\) origin/);
  });
}

test('an empty value counts as missing', () => {
  assert.throws(() => readFrontendUrl({ FRONTEND_URL: '' }), /Missing FRONTEND_URL/);
});
