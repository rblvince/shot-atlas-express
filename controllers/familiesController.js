import prisma from '../lib/prismaClient.js';

// GET /families — every family with how many shots it has
async function index(req, res) {
  const families = await prisma.family.findMany({
    select: { id: true, name: true, color: true, _count: { select: { shots: true } } },
    orderBy: { id: 'asc' },
  });
  res.json(families);
}

export default { index };
