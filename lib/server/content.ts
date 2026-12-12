import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "./db";
import fallback from "@/data/portfolio.json";
import type { PortfolioData, Profile, Socials } from "@/types/portfolio";

/** Cache tag for the public page — every admin save expires it (actions/content.ts). */
export const PORTFOLIO_TAG = "portfolio";

const byOrder = { order: "asc" as const };

/** Throws if the DB is unreachable, so a failure is never cached. */
const loadFromDb = unstable_cache(
  async (): Promise<PortfolioData> => {
    const [profile, stats, milestones, expertise, ventures, achievements, testimonials, insights, clients] =
      await Promise.all([
        prisma.profile.findUnique({ where: { id: 1 } }),
        prisma.stat.findMany({ orderBy: byOrder }),
        prisma.milestone.findMany({ orderBy: byOrder }),
        prisma.expertise.findMany({ orderBy: byOrder }),
        prisma.venture.findMany({ orderBy: byOrder }),
        prisma.achievement.findMany({ orderBy: byOrder }),
        prisma.testimonial.findMany({ where: { published: true }, orderBy: byOrder }),
        prisma.insight.findMany({ where: { published: true }, orderBy: byOrder }),
        prisma.client.findMany({ orderBy: byOrder }),
      ]);

    let p: Profile = fallback.profile as Profile;
    if (profile) {
      const { id: _id, updatedAt: _u, ...rest } = profile;
      p = { ...rest, socials: (profile.socials ?? {}) as Socials };
    }
    return { profile: p, stats, milestones, expertise, ventures, achievements, testimonials, insights, clients };
  },
  ["portfolio"],
  { tags: [PORTFOLIO_TAG], revalidate: 3600 }
);

/**
 * Public portfolio content, served from Next's data cache (no DB hit per visit).
 * Falls back to the bundled JSON if the DB is unreachable.
 */
export async function getPortfolio(): Promise<PortfolioData> {
  try {
    return await loadFromDb();
  } catch (err) {
    console.error("[content] DB unavailable, serving fallback JSON:", err);
    return fallback as PortfolioData;
  }
}
