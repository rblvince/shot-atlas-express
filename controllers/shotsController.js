import prisma from '../lib/prismaClient.js';
import sendError from '../utils/sendError.js';
import parseShotQuery from '../utils/parseShotQuery.js';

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

export default { index, show };
