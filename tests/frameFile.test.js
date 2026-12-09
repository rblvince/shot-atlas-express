import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { detectImageType, uploadFrameName, uploadedFramePath, UPLOADS_DIR } from '../utils/frameFile.js';

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46, 0x49, 0x46, 0, 0]);
const WEBP = Buffer.from('RIFF\x24\x00\x00\x00WEBPVP8 ', 'latin1');

test('detects PNG, JPEG and WebP from their first bytes', () => {
  assert.equal(detectImageType(PNG), 'png');
  assert.equal(detectImageType(JPEG), 'jpg');
  assert.equal(detectImageType(WEBP), 'webp');
});

test('rejects anything else, whatever it claims to be', () => {
  assert.equal(detectImageType(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>')), null);
  assert.equal(detectImageType(Buffer.from('GIF89a......')), null);
  assert.equal(detectImageType(Buffer.from('RIFF\x24\x00\x00\x00WAVEfmt ', 'latin1')), null);
  assert.equal(detectImageType(Buffer.alloc(0)), null);
  assert.equal(detectImageType(undefined), null);
});

test('builds a server-chosen file name under /uploads', () => {
  const name = uploadFrameName(7, 'png');
  assert.match(name, /^\/uploads\/7-[0-9a-f]{16}\.png$/);
  assert.notEqual(uploadFrameName(7, 'png'), name);
});

test('maps an uploaded frame to its file inside the uploads folder', () => {
  assert.equal(uploadedFramePath('/uploads/7-0123456789abcdef.png'), path.join(UPLOADS_DIR, '7-0123456789abcdef.png'));
});

test('with an owner id, maps only that shot\'s own files', () => {
  assert.equal(uploadedFramePath('/uploads/7-0123456789abcdef.png', 7), path.join(UPLOADS_DIR, '7-0123456789abcdef.png'));
  assert.equal(uploadedFramePath('/uploads/7-0123456789abcdef.png', 5), null);
  assert.equal(uploadedFramePath('/uploads/17-0123456789abcdef.png', 7), null);
});

test('never maps seed frames, traversal or foreign paths', () => {
  assert.equal(uploadedFramePath('/frames/primo-piano.png'), null);
  assert.equal(uploadedFramePath('/uploads/../frames/primo-piano.png'), null);
  assert.equal(uploadedFramePath('/uploads/sub/7-a.png'), null);
  assert.equal(uploadedFramePath('https://evil.com/uploads/7-a.png'), null);
  assert.equal(uploadedFramePath(null), null);
});
