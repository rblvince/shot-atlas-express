import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url));
export const FRAMES_DIR = path.join(PUBLIC_DIR, 'frames');

// The frames of the atlas change only with a new deploy: a week in the browser's cache.
// Uploads are left alone: the owner can replace or delete one at any time.
const FRAMES_CACHE = 'public, max-age=604800';

const isInside = (dir, filePath) => {
  const relative = path.relative(dir, filePath);
  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative);
};

// setHeaders of express.static: nosniff on every file, so browsers trust only the served type.
function staticHeaders(res, filePath) {
  res.set('X-Content-Type-Options', 'nosniff');
  if (isInside(FRAMES_DIR, filePath)) res.set('Cache-Control', FRAMES_CACHE);
}

export default staticHeaders;
