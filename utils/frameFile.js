// Uploaded frames: what the file really is, where it goes, and which files we may delete.
// Only files under public/uploads are ever written or removed: the seed frames in
// public/frames are never touched.

import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const UPLOADS_DIR = fileURLToPath(new URL('../public/uploads', import.meta.url));
export const UPLOADS_URL = '/uploads/';

const startsWith = (buffer, bytes, offset = 0) =>
  buffer.length >= offset + bytes.length && bytes.every((byte, i) => buffer[offset + i] === byte);

const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const JPEG = [0xff, 0xd8, 0xff];
const RIFF = [...Buffer.from('RIFF')];
const WEBP = [...Buffer.from('WEBP')];

// The type comes from the file's own bytes, never from its name or the browser's claim.
export function detectImageType(buffer) {
  if (!Buffer.isBuffer(buffer)) return null;
  if (startsWith(buffer, PNG)) return 'png';
  if (startsWith(buffer, JPEG)) return 'jpg';
  if (startsWith(buffer, RIFF) && startsWith(buffer, WEBP, 8)) return 'webp';
  return null;
}

// Public path stored in shot.frame, e.g. /uploads/7-9f2c4a1b0d3e5f67.png
export function uploadFrameName(shotId, ext) {
  return `${UPLOADS_URL}${shotId}-${crypto.randomBytes(8).toString('hex')}.${ext}`;
}

const UPLOADED_NAME = /^\d+-[0-9a-f]{16}\.(png|jpg|webp)$/;

// Absolute path of an uploaded frame, or null for seed frames and anything suspicious.
// With ownerId it also requires the file to belong to that shot (its name starts with the id):
// a frame copied onto another shot through PATCH can never get the original file deleted.
export function uploadedFramePath(frame, ownerId = null) {
  if (typeof frame !== 'string' || !frame.startsWith(UPLOADS_URL)) return null;
  const name = frame.slice(UPLOADS_URL.length);
  if (!UPLOADED_NAME.test(name)) return null;
  if (ownerId !== null && !name.startsWith(`${ownerId}-`)) return null;
  return path.join(UPLOADS_DIR, name);
}

// Deletes the uploaded frame file of shot ownerId. Seed frames, other shots' files and
// unknown paths are left alone; a file that is already gone is fine. Other failures are
// logged, never thrown: the database is the source of truth and a stray file must not
// fail the request.
export async function removeUploadedFrame(frame, ownerId) {
  const filePath = uploadedFramePath(frame, ownerId);
  if (!filePath) return;
  try {
    await fs.rm(filePath, { force: true });
  } catch (err) {
    console.error(`Could not remove ${filePath}`, err);
  }
}
