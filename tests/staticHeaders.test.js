import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import staticHeaders, { FRAMES_DIR } from '../utils/staticHeaders.js';

// A stand-in for express's response: only the headers it was given.
function fakeResponse() {
  const headers = {};
  return { headers, set: (name, value) => { headers[name] = value; } };
}

test('every static file is served with nosniff', () => {
  const res = fakeResponse();
  staticHeaders(res, path.join(FRAMES_DIR, '..', 'uploads', '7-0123456789abcdef.jpg'));
  assert.equal(res.headers['X-Content-Type-Options'], 'nosniff');
});

test('the frames of the atlas are cached for a week', () => {
  for (const file of ['primo-piano.jpg', path.join('640', 'primo-piano.jpg'), 'dettaglio.png']) {
    const res = fakeResponse();
    staticHeaders(res, path.join(FRAMES_DIR, file));
    assert.equal(res.headers['Cache-Control'], 'public, max-age=604800', file);
  }
});

test('uploads are not cached: the owner can replace or delete them', () => {
  const res = fakeResponse();
  staticHeaders(res, path.join(FRAMES_DIR, '..', 'uploads', '7-0123456789abcdef.jpg'));
  assert.equal(res.headers['Cache-Control'], undefined);
});

test('a folder that only starts like the frames one is not the frames folder', () => {
  const res = fakeResponse();
  staticHeaders(res, `${FRAMES_DIR}-old${path.sep}primo-piano.jpg`);
  assert.equal(res.headers['Cache-Control'], undefined);
});
