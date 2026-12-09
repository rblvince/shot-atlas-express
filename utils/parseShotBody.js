// Validates the JSON body of POST /shots (full) and PATCH /shots/:id (partial).
// Returns { error } or { data } ready for Prisma: strings trimmed, equipment upper-cased,
// unknown fields dropped. It does not touch the database: family existence and
// duplicate names are checked by the controller.

import isStringValid from './isStringValid.js';
import { EQUIPMENT } from './parseShotQuery.js';

const TEXT_FIELDS = [
  { key: 'name', max: 80 },
  { key: 'description', max: 2000 },
  { key: 'emotion', max: 150 },
  { key: 'phoneTip', max: 2000 },
];
const FRAME_MAX = 255;
const NULLABLE_FIELDS = ['frame', 'frameCredit'];

function parseShotBody(body, { partial = false } = {}) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) return { error: 'Invalid body' };

  const data = {};
  const has = (key) => body[key] !== undefined;

  for (const { key, max } of TEXT_FIELDS) {
    if (!has(key)) {
      if (partial) continue;
      return { error: `Invalid ${key}` };
    }
    if (!isStringValid(body[key]) || body[key].trim().length > max) return { error: `Invalid ${key}` };
    data[key] = body[key].trim();
  }

  if (has('familyId') || !partial) {
    if (!Number.isInteger(body.familyId) || body.familyId < 1) return { error: 'Invalid familyId' };
    data.familyId = body.familyId;
  }

  if (has('equipment')) {
    const value = typeof body.equipment === 'string' ? body.equipment.toUpperCase() : null;
    if (!EQUIPMENT.includes(value)) return { error: 'Invalid equipment' };
    data.equipment = value;
  }

  // frame and frameCredit: a short string, or null to clear it
  for (const key of NULLABLE_FIELDS) {
    if (!has(key)) continue;
    const value = body[key];
    if (value !== null && (!isStringValid(value) || value.trim().length > FRAME_MAX)) return { error: `Invalid ${key}` };
    data[key] = value === null ? null : value.trim();
  }

  if (partial && Object.keys(data).length === 0) return { error: 'Nothing to update' };
  return { data };
}

export default parseShotBody;
