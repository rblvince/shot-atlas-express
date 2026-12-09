const HOPS = /^\d+$/;

// Express's 'trust proxy' setting, read from TRUST_PROXY at startup.
// Behind a host's proxy (Render, Railway, nginx) every request arrives from the proxy's IP, so the
// write limiter would count all clients as one. Trusting a fixed number of hops makes req.ip the
// real client; `true` would trust any X-Forwarded-For a client invents, so it is refused.
export default function readTrustProxy(env) {
  const value = env.TRUST_PROXY?.trim();
  if (!value) return false;
  if (!HOPS.test(value)) throw new Error(`TRUST_PROXY must be a whole number of hops (e.g. 1), got "${value}"`);
  return Number(value);
}
