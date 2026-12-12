import "server-only";
import { cache } from "react";
import { prisma } from "./db";
import fallback from "@/data/portfolio.json";
import type { PortfolioData, Profile, Socials } from "@/types/portfolio";

const byOrder = { order: "asc" as const };

/** Public portfolio content. Falls back to the bundled JSON if the DB is unreachable. */
export const getPortfolio = cache(async (): Promise<PortfolioData> => {
  try {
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

    return {
      profile: profile
        ? ({ ...profile, socials: (profile.socials ?? {}) as Socials } as Profile)
        : (fallback.profile as Profile),
      stats,
      milestones,
      expertise,
      ventures,
      achievements,
      testimonials,
      insights,
      clients,
    };
  } catch (err) {
    console.error("[content] DB unavailable, serving fallback JSON:", err);
    return fallback as PortfolioData;
  }
});
