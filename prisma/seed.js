import prisma from '../lib/prismaClient.js';
import { FAMILIES, SHOTS } from './data/shots.js';
import fs from 'node:fs/promises';
import slugify from '../utils/slugify.js';
import seedFrame from '../utils/seedFrame.js';
import { FRAME_CREDITS } from './data/frameCredits.js';

const FRAMES_DIR = new URL('../public/frames/', import.meta.url);

async function main() {
  // Shots first: they hold the foreign key to Family
  await prisma.shot.deleteMany();
  await prisma.family.deleteMany();

  await prisma.family.createMany({ data: FAMILIES });
  const families = await prisma.family.findMany();
  const familyIdByName = Object.fromEntries(families.map((f) => [f.name, f.id]));

  // Each shot's frame, served by express.static from public/frames: photo first, then pixel-art
  const files = await fs.readdir(FRAMES_DIR);
  const shots = SHOTS.map(({ family, ...shot }) => {
    const slug = slugify(shot.name);
    const frame = seedFrame(slug, files);
    // Only the stock photos carry a credit: the pixel-art fallbacks are ours
    const frameCredit = frame?.endsWith('.jpg') ? FRAME_CREDITS[slug] ?? null : null;
    return { ...shot, familyId: familyIdByName[family], frame, frameCredit };
  });
  await prisma.shot.createMany({ data: shots });

  console.log(`Seeded ${families.length} families and ${shots.length} shots`);
}

main()
  .catch((err) => { console.error(err); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
