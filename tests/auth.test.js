import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, createSign } from 'node:crypto';
import express from 'express';
import { createRequireAuth, readAuthConfig, requireOwner } from '../middlewares/requireAuth.js';
import { createWriteLimiter } from '../middlewares/writeLimiter.js';
import errorsHandler from '../middlewares/errorsHandler.js';

const ISSUER = 'https://atlas-test.example.com/';
const AUDIENCE = 'https://shot-atlas-api';
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const { privateKey: otherKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });

const base64url = (value) => Buffer.from(value).toString('base64url');

// A real RS256 JWT, signed here: the middleware verifies it with the matching public key.
function signToken(claims = {}, key = privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64url(JSON.stringify({
    iss: ISSUER, aud: AUDIENCE, sub: 'auth0|owner', iat: now, exp: now + 600, ...claims,
  }));
  const signature = createSign('RSA-SHA256').update(`${header}.${payload}`).sign(key, 'base64url');
  return `${header}.${payload}.${signature}`;
}

let server;
let baseUrl;

before(async () => {
  const requireAuth = createRequireAuth({
    issuer: ISSUER,
    audience: AUDIENCE,
    publicKey: publicKey.export({ type: 'spki', format: 'pem' }),
    tokenSigningAlg: 'RS256',
  });
  const app = express();
  app.get('/open', (req, res) => res.json({ ok: true }));
  app.post('/closed', requireAuth, (req, res) => res.json({ sub: req.auth.payload.sub }));
  app.post('/owner', requireAuth, requireOwner('auth0|owner'), (req, res) => res.json({ ok: true }));
  app.post('/limited', createWriteLimiter({ limit: 2 }), (req, res) => res.json({ ok: true }));
  app.use(errorsHandler);
  await new Promise((resolve) => { server = app.listen(0, resolve); });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

const post = (path, token) => fetch(`${baseUrl}${path}`, {
  method: 'POST',
  headers: token ? { Authorization: `Bearer ${token}` } : {},
});

test('reads stay open without a token', async () => {
  const res = await fetch(`${baseUrl}/open`);
  assert.equal(res.status, 200);
});

test('a write without a token is refused with 401 and the JSON envelope', async () => {
  const res = await post('/closed');
  assert.equal(res.status, 401);
  assert.deepEqual(await res.json(), { error: 'Unauthorized', status: 401 });
  assert.match(res.headers.get('www-authenticate'), /^Bearer/);
});

test('a valid token from the owner passes and exposes its claims', async () => {
  const res = await post('/closed', signToken());
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { sub: 'auth0|owner' });
});

test('the owner passes the owner check', async () => {
  const res = await post('/owner', signToken());
  assert.equal(res.status, 200);
});

test('a valid token of another Auth0 user is refused with 403', async () => {
  const res = await post('/owner', signToken({ sub: 'auth0|stranger' }));
  assert.equal(res.status, 403);
  assert.deepEqual(await res.json(), { error: 'Forbidden', status: 403 });
});

test('a token signed with another key is refused', async () => {
  const res = await post('/closed', signToken({}, otherKey));
  assert.equal(res.status, 401);
});

test('a token for another API (audience) is refused', async () => {
  const res = await post('/closed', signToken({ aud: 'https://another-api' }));
  assert.equal(res.status, 401);
});

test('an expired token is refused', async () => {
  const past = Math.floor(Date.now() / 1000) - 3600;
  const res = await post('/closed', signToken({ iat: past - 600, exp: past }));
  assert.equal(res.status, 401);
});

test('a malformed token is refused without a server error', async () => {
  const res = await post('/closed', 'not-a-jwt');
  assert.equal(res.status, 401);
});

test('writes over the limit get 429 with the JSON envelope', async () => {
  assert.equal((await post('/limited')).status, 200);
  assert.equal((await post('/limited')).status, 200);
  const res = await post('/limited');
  assert.equal(res.status, 429);
  assert.deepEqual(await res.json(), { error: 'Too many requests, try again later', status: 429 });
});

test('auth config: reads audience and issuer from the environment', () => {
  const config = readAuthConfig({
    AUTH0_AUDIENCE: AUDIENCE, AUTH0_ISSUER_BASE_URL: 'https://dev-x.eu.auth0.com', AUTH0_OWNER_SUB: 'auth0|owner',
  });
  assert.deepEqual(config, {
    audience: AUDIENCE, issuerBaseURL: 'https://dev-x.eu.auth0.com', ownerSub: 'auth0|owner',
  });
});

test('auth config: a missing variable stops the server with a clear message', () => {
  assert.throws(() => readAuthConfig({ AUTH0_AUDIENCE: AUDIENCE }), /AUTH0_ISSUER_BASE_URL, AUTH0_OWNER_SUB/);
  assert.throws(() => readAuthConfig({ AUTH0_ISSUER_BASE_URL: 'https://dev-x.eu.auth0.com' }), /AUTH0_AUDIENCE/);
});
