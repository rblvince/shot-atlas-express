// The React frontend's origin, for CORS. Read once at startup and checked, so a missing or
// malformed value stops the server with a clear message instead of failing later in the browser
// as an obscure CORS error. CORS compares origins exactly: scheme://host[:port], nothing more.
export default function readFrontendUrl(env) {
  const value = env.FRONTEND_URL?.trim();
  if (!value) throw new Error('Missing FRONTEND_URL in .env (e.g. http://localhost:5173)');
  if (value.endsWith('/')) throw new Error('FRONTEND_URL must not end with a trailing slash');
  if (!isHttpOrigin(value)) throw new Error(`FRONTEND_URL must be an http(s) origin, got "${value}"`);
  return value;
}

function isHttpOrigin(value) {
  try {
    const url = new URL(value);
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.origin === value;
  } catch {
    return false;
  }
}
