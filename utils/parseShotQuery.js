// Validates the query string of GET /shots and turns it into a Prisma `where`.
// Returns { error } or { where, page, take }.

export const PAGE_SIZE = 12;
export const EQUIPMENT = ['NONE', 'TRIPOD', 'GIMBAL', 'SLIDER', 'DRONE'];

function parseShotQuery({ family, equipment, q, page }) {
  const where = {};

  if (family !== undefined) {
    const familyId = Number(family);
    if (!Number.isInteger(familyId) || familyId < 1) return { error: 'Invalid family' };
    where.familyId = familyId;
  }

  if (equipment !== undefined) {
    const value = String(equipment).toUpperCase();
    if (!EQUIPMENT.includes(value)) return { error: 'Invalid equipment' };
    where.equipment = value;
  }

  if (q !== undefined) {
    const text = String(q).trim();
    if (text.length < 2 || text.length > 50) return { error: 'Invalid q' };
    where.OR = [{ name: { contains: text } }, { description: { contains: text } }];
  }

  const pageNumber = page === undefined ? 1 : Number(page);
  if (!Number.isInteger(pageNumber) || pageNumber < 1) return { error: 'Invalid page' };

  return { where, page: pageNumber, take: PAGE_SIZE };
}

export default parseShotQuery;
