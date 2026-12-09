import prisma from '../lib/prismaClient.js';
import { FAMILIES, SHOTS } from './data/shots.js';
import slugify from '../utils/slugify.js';

async function main() {
  // Shots first: they hold the foreign key to Family
  await prisma.shot.deleteMany();
  await prisma.family.deleteMany();

  await prisma.family.createMany({ data: FAMILIES });
  const families = await prisma.family.findMany();
  const familyIdByName = Object.fromEntries(families.map((f) => [f.name, f.id]));

  // Each shot's pixel-art frame, served by express.static from public/frames
  const shots = SHOTS.map(({ family, ...shot }) => ({
    ...shot,
    familyId: familyIdByName[family],
    frame: `/frames/${slugify(shot.name)}.png`,
  }));
  await prisma.shot.createMany({ data: shots });

  console.log(`Seeded ${families.length} families and ${shots.length} shots`);
}

main()
  .catch((err) => { console.error(err); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
