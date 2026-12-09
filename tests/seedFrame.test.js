import { test } from 'node:test';
import assert from 'node:assert/strict';
import seedFrame from '../utils/seedFrame.js';

test('prefers the photo, then the pixel-art frame', () => {
  const files = ['primo-piano.jpg', 'primo-piano.png', 'dettaglio.png'];
  assert.equal(seedFrame('primo-piano', files), '/frames/primo-piano.jpg');
  assert.equal(seedFrame('dettaglio', files), '/frames/dettaglio.png');
});

test('no file for the shot means no frame', () => {
  assert.equal(seedFrame('zoom', ['primo-piano.jpg']), null);
});
