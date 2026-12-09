import prisma from '../lib/prismaClient.js';
import sendError from '../utils/sendError.js';
import parseShotQuery from '../utils/parseShotQuery.js';
import parseShotBody from '../utils/parseShotBody.js';
import fs from 'node:fs/promises';
import {
  detectImageType, uploadFrameName, uploadedFramePath, removeUploadedFrame, UPLOADS_DIR,
} from '../utils/frameFile.js';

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
  // A frame replaced through JSON (or cleared with null) leaves its uploaded file behind.
  if (data.frame !== undefined && data.frame !== found.shot.frame) await removeUploadedFrame(found.shot.frame, found.id);
  res.json(updatedShot);
}

// PUT /shots/:id/frame — multipart, field "frame": PNG, JPEG or WebP up to 2 MB
async function uploadFrame(req, res) {
  const found = await findShot(req);
  if (found.error) return sendError(res, found.status, found.error);
  if (!req.file) return sendError(res, 400, 'Missing frame file');

  const ext = detectImageType(req.file.buffer);
  if (!ext) return sendError(res, 400, 'Frame must be a PNG, JPEG or WebP image');

  const frame = uploadFrameName(found.id, ext);
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  await fs.writeFile(uploadedFramePath(frame), req.file.buffer, { flag: 'wx' });

  let updatedShot;
  try {
    updatedShot = await prisma.shot.update({ where: { id: found.id }, data: { frame } });
  } catch (err) {
    await removeUploadedFrame(frame, found.id);
    throw err;
  }

  await removeUploadedFrame(found.shot.frame, found.id);
  res.json(updatedShot);
}

// DELETE /shots/:id — 204 with an empty body
async function destroy(req, res) {
  const found = await findShot(req);
  if (found.error) return sendError(res, found.status, found.error);

  await prisma.shot.delete({ where: { id: found.id } });
  await removeUploadedFrame(found.shot.frame, found.id);
  res.sendStatus(204);
}

export default { index, show, store, update, uploadFrame, destroy };
