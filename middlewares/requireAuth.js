import { auth } from 'express-oauth2-jwt-bearer';
import sendError from '../utils/sendError.js';

// Reads the Auth0 settings from the environment and fails fast when one is missing:
// a server that started without them would leave every write route unprotected or broken.
export function readAuthConfig(env) {
  const audience = env.AUTH0_AUDIENCE;
  const issuerBaseURL = env.AUTH0_ISSUER_BASE_URL;
  const ownerSub = env.AUTH0_OWNER_SUB;
  const missing = [
    ['AUTH0_AUDIENCE', audience], ['AUTH0_ISSUER_BASE_URL', issuerBaseURL], ['AUTH0_OWNER_SUB', ownerSub],
  ]
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (missing.length > 0) {
    throw new Error(`Missing Auth0 settings in .env: ${missing.join(', ')}`);
  }
  return { audience, issuerBaseURL, ownerSub };
}

// Checks the "Authorization: Bearer <JWT>" header: signature (Auth0's public keys),
// issuer, audience and expiry. On success the decoded token is in req.auth.
export function createRequireAuth(options) {
  return auth(options);
}

// A valid token only proves who the user is. The atlas has a single owner: any other Auth0 user
// (for example someone who signed up while sign-ups were open) is refused with 403.
export function requireOwner(ownerSub) {
  return (req, res, next) => {
    if (req.auth?.payload?.sub !== ownerSub) return sendError(res, 403, 'Forbidden');
    return next();
  };
}
