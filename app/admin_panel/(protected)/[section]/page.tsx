import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/server/admin";
import { getSectionItems } from "@/lib/server/admin-data";
import { sectionBySlug } from "@/lib/admin-sections";
import CrudList from "@/components/admin/CrudList";
import { PageHeader } from "@/components/admin/ui";

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const cfg = sectionBySlug((await params).section);
  if (!cfg) notFound();

  const [, rows] = await Promise.all([requireAdmin(), getSectionItems(cfg.kind)]);
  const items = rows as Parameters<typeof CrudList>[0]["items"];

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
