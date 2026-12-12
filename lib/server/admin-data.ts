import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "./db";
import fallback from "@/data/portfolio.json";
import type { Kind } from "@/lib/kinds";
import type { Profile, Socials } from "@/types/portfolio";

/**
 * Cached reads for the admin panel. The database is far away (~200 ms per
 * round-trip), so every admin page reads from Next's data cache and each
 * mutation expires only the tag it touched (see actions/content.ts).
 */
export const TAGS = {
  messages: "messages",
  profile: "profile",
  kind: (k: Kind) => `kind:${k}`,
};

const byOrder = { orderBy: { order: "asc" as const } };

const FETCH: Record<Kind, () => Promise<unknown[]>> = {
  stat: () => prisma.stat.findMany(byOrder),
  milestone: () => prisma.milestone.findMany(byOrder),
  expertise: () => prisma.expertise.findMany(byOrder),
  venture: () => prisma.venture.findMany(byOrder),
  achievement: () => prisma.achievement.findMany(byOrder),
  testimonial: () => prisma.testimonial.findMany(byOrder),
  insight: () => prisma.insight.findMany(byOrder),
  client: () => prisma.client.findMany(byOrder),
};
const KINDS = Object.keys(FETCH) as Kind[];

export const getSectionItems = (kind: Kind) =>
  unstable_cache(() => FETCH[kind](), ["admin-section", kind], { tags: [TAGS.kind(kind)] })();

export const getUnreadCount = unstable_cache(
  () => prisma.message.count({ where: { read: false } }),
  ["admin-unread"],
  { tags: [TAGS.messages] }
);

export const getAdminProfile = unstable_cache(
  async (): Promise<Profile> => {
    const p = await prisma.profile.findUnique({ where: { id: 1 } });
    if (!p) return fallback.profile as Profile;
    const { id: _id, updatedAt: _u, ...rest } = p;
    return { ...rest, socials: (p.socials ?? {}) as Socials };
  },
  ["admin-profile"],
  { tags: [TAGS.profile] }
);

export const getMessages = unstable_cache(
  async () =>
    (await prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 300 })).map((m) => ({
      ...m,
      createdAt: m.createdAt.toISOString(),
    })),
  ["admin-messages"],
  { tags: [TAGS.messages] }
);

/** Everything the dashboard shows, in one cached call. Dates are ISO strings (cache-safe). */
export const getDashboard = unstable_cache(
  async () => {
    const [milestones, ventures, achievements, insights, testimonials, clients, byTopic, recent] = await Promise.all([
      prisma.milestone.count(),
      prisma.venture.count(),
      prisma.achievement.count(),
      prisma.insight.count({ where: { published: true } }),
      prisma.testimonial.count({ where: { published: true } }),
      prisma.client.count(),
      // one query gives total, unread and per-topic counts
      prisma.message.groupBy({ by: ["topic", "read"], _count: { _all: true } }),
      prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    ]);

    const topics = new Map<string, number>();
    let messages = 0;
    let unread = 0;
    for (const g of byTopic) {
      messages += g._count._all;
      if (!g.read) unread += g._count._all;
      topics.set(g.topic, (topics.get(g.topic) ?? 0) + g._count._all);
    }

    return {
      milestones,
      ventures,
      achievements,
      insights,
      testimonials,
      clients,
      messages,
      unread,
      topics: [...topics].map(([topic, count]) => ({ topic, count })).sort((a, b) => b.count - a.count),
      recent: recent.map((m) => ({ ...m, createdAt: m.createdAt.toISOString() })),
    };
  },
  ["admin-dashboard"],
  { tags: [TAGS.messages, ...KINDS.map(TAGS.kind)] }
);
