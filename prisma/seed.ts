/**
 * Seeds the database from data/portfolio.json.
 * Safe by default: only seeds tables that are empty.
 * Run with `npm run db:seed`  (add `-- --force` to wipe & reseed content).
 */
import { PrismaClient } from "@prisma/client";
import data from "../data/portfolio.json";

const prisma = new PrismaClient();
const force = process.argv.includes("--force");

const strip = <T extends { id: string }>(rows: T[]) => rows.map(({ id: _id, ...r }) => r);

async function main() {
  if (force) {
    await prisma.$transaction([
      prisma.stat.deleteMany(),
      prisma.milestone.deleteMany(),
      prisma.expertise.deleteMany(),
      prisma.venture.deleteMany(),
      prisma.achievement.deleteMany(),
      prisma.testimonial.deleteMany(),
      prisma.insight.deleteMany(),
      prisma.client.deleteMany(),
      prisma.profile.deleteMany(),
    ]);
  }

  if (!(await prisma.profile.findUnique({ where: { id: 1 } }))) {
    await prisma.profile.create({ data: { id: 1, ...data.profile } });
    console.log("✓ profile");
  }

  const tables = [
    ["stats", prisma.stat, data.stats],
    ["milestones", prisma.milestone, data.milestones],
    ["expertise", prisma.expertise, data.expertise],
    ["ventures", prisma.venture, data.ventures],
    ["achievements", prisma.achievement, data.achievements],
    ["testimonials", prisma.testimonial, data.testimonials],
    ["insights", prisma.insight, data.insights],
    ["clients", prisma.client, data.clients],
  ] as const;

  for (const [label, model, rows] of tables) {
    const m = model as any;
    if ((await m.count()) === 0) {
      await m.createMany({ data: strip(rows as { id: string }[]) });
      console.log(`✓ ${label}`);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
