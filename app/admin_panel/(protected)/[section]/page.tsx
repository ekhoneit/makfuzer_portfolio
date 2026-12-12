import { notFound } from "next/navigation";
import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import { sectionBySlug } from "@/lib/admin-sections";
import type { Kind } from "@/lib/kinds";
import CrudList from "@/components/admin/CrudList";
import { PageHeader } from "@/components/admin/ui";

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

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  await requireAdmin();
  const cfg = sectionBySlug((await params).section);
  if (!cfg) notFound();

  const items = (await FETCH[cfg.kind]()) as Parameters<typeof CrudList>[0]["items"];

  return (
    <>
      <PageHeader title={cfg.title} desc={cfg.desc} />
      <CrudList
        kind={cfg.kind}
        items={items}
        fields={cfg.fields}
        titleKey={cfg.titleKey}
        subtitleKeys={cfg.subtitleKeys}
        thumbKey={cfg.thumbKey}
        quickToggles={cfg.quickToggles}
        addLabel={cfg.addLabel}
      />
    </>
  );
}
