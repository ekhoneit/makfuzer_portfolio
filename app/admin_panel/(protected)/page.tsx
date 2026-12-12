import Link from "next/link";
import { Route, Building2, Trophy, Newspaper, MessageSquareQuote, Handshake, Inbox, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";

export default async function Dashboard() {
  await requireAdmin();
  const [milestones, ventures, achievements, insights, testimonials, clients, messages, unread, recent, topics] =
    await Promise.all([
      prisma.milestone.count(),
      prisma.venture.count(),
      prisma.achievement.count(),
      prisma.insight.count({ where: { published: true } }),
      prisma.testimonial.count({ where: { published: true } }),
      prisma.client.count(),
      prisma.message.count(),
      prisma.message.count({ where: { read: false } }),
      prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
      prisma.message.groupBy({ by: ["topic"], _count: { _all: true } }),
    ]);

  const cards = [
    { label: "Inbox", value: messages, sub: `${unread} unread`, href: "/admin_panel/messages", icon: Inbox },
    { label: "Journey", value: milestones, sub: "milestones", href: "/admin_panel/journey", icon: Route },
    { label: "Ventures", value: ventures, sub: "companies", href: "/admin_panel/ventures", icon: Building2 },
    { label: "Recognition", value: achievements, sub: "awards & features", href: "/admin_panel/recognition", icon: Trophy },
    { label: "Insights", value: insights, sub: "published", href: "/admin_panel/insights", icon: Newspaper },
    { label: "Testimonials", value: testimonials, sub: "published", href: "/admin_panel/testimonials", icon: MessageSquareQuote },
    { label: "Clients", value: clients, sub: "in the strip", href: "/admin_panel/clients", icon: Handshake },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Welcome back</h1>
      <p className="mt-1 text-sm text-muted">Every change here goes live on the site instantly.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, sub, href, icon: Icon }, i) => (
          <Link key={label} href={href} className={`card card-hover p-5 ${i === 0 ? "border-gold/40 bg-gold/[0.06]" : ""}`}>
            <Icon size={17} className="text-gold" />
            <p className="mt-4 font-display text-3xl font-semibold">{value}</p>
            <p className="mt-0.5 text-sm text-muted">
              {label} · {sub}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Latest enquiries</h2>
            <Link href="/admin_panel/messages" className="flex items-center gap-1 text-xs text-muted hover:text-gold">
              Open inbox <ArrowRight size={12} />
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No messages yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {recent.map((m) => (
                <li key={m.id} className="flex items-center gap-3 py-3 text-sm">
                  {!m.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />}
                  <span className="shrink-0 font-medium">{m.name}</span>
                  <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[10px] text-muted">{m.topic}</span>
                  <span className="truncate text-muted">{m.body}</span>
                  <span className="ml-auto shrink-0 text-[11px] text-muted">{m.createdAt.toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card p-5">
          <h2 className="font-semibold">Enquiries by topic</h2>
          {topics.length === 0 ? (
            <p className="mt-4 text-sm text-muted">Nothing yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {topics
                .sort((a, b) => b._count._all - a._count._all)
                .map((t) => (
                  <li key={t.topic}>
                    <div className="flex justify-between text-sm">
                      <span>{t.topic}</span>
                      <span className="text-muted">{t._count._all}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${(t._count._all / messages) * 100}%` }} />
                    </div>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
