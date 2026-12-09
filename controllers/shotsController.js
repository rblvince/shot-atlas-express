import prisma from '../lib/prismaClient.js';
import sendError from '../utils/sendError.js';
import parseShotQuery from '../utils/parseShotQuery.js';
import parseShotBody from '../utils/parseShotBody.js';

// GET /shots?family=&equipment=&q=&page= — light list, filtered and paginated
async function index(req, res) {
  const { error, where, page, take } = parseShotQuery(req.query);
  if (error) return sendError(res, 400, error);

  const [total, shots] = await Promise.all([
    prisma.shot.count({ where }),
    prisma.shot.findMany({
      where,
      select: {
        id: true, name: true, emotion: true, equipment: true, frame: true,
        family: { select: { id: true, name: true, color: true } },
      },
      orderBy: { id: 'asc' },
      skip: (page - 1) * take,
      take,
    }),
  ]);

  res.json({ page, pages: Math.ceil(total / take), total, results: shots });
}

// GET /shots/:id — full detail with its family
async function show(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return sendError(res, 400, 'Invalid id');

  const shot = await prisma.shot.findUnique({
    where: { id },
    include: { family: { select: { id: true, name: true, color: true } } },
    omit: { familyId: true },
  });
  if (!shot) return sendError(res, 404, 'Shot not found');

  res.json(shot);
}

// Shared checks for store/update: the family must exist (400) and the name must be free (409).
async function checkRelations({ familyId, name }, ownId = null) {
  if (familyId !== undefined) {
    const family = await prisma.family.findUnique({ where: { id: familyId } });
    if (!family) return { status: 400, error: 'Invalid familyId' };
  }
  if (name !== undefined) {
    const sameName = await prisma.shot.findUnique({ where: { name } });
    if (sameName && sameName.id !== ownId) return { status: 409, error: 'Shot name already exists' };
  }
  return null;
}

// Reads and validates :id, then loads the shot. Returns { id, shot } or { status, error }.
async function findShot(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return { status: 400, error: 'Invalid id' };

  const shot = await prisma.shot.findUnique({ where: { id } });
  if (!shot) return { status: 404, error: 'Shot not found' };
  return { id, shot };
}

// POST /shots — create a shot
async function store(req, res) {
  const { error, data } = parseShotBody(req.body);
  if (error) return sendError(res, 400, error);

  const conflict = await checkRelations(data);
  if (conflict) return sendError(res, conflict.status, conflict.error);

  const newShot = await prisma.shot.create({ data });
  res.status(201).json(newShot);
}

// PATCH /shots/:id — partial update: only the fields sent change
async function update(req, res) {
  const found = await findShot(req);
  if (found.error) return sendError(res, found.status, found.error);

  const { error, data } = parseShotBody(req.body, { partial: true });
  if (error) return sendError(res, 400, error);

  const conflict = await checkRelations(data, found.id);
  if (conflict) return sendError(res, conflict.status, conflict.error);

  const updatedShot = await prisma.shot.update({ where: { id: found.id }, data });
  res.json(updatedShot);
}

// DELETE /shots/:id — 204 with an empty body
async function destroy(req, res) {
  const found = await findShot(req);
  if (found.error) return sendError(res, found.status, found.error);

  await prisma.shot.delete({ where: { id: found.id } });
  res.sendStatus(204);
}

export default { index, show, store, update, destroy };
