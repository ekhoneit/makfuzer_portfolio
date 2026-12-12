import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import MessagesList from "@/components/admin/MessagesList";
import { PageHeader } from "@/components/admin/ui";

export default async function MessagesPage() {
  await requireAdmin();
  const rows = await prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 300 });
  return (
    <>
      <PageHeader title="Inbox" desc="Enquiries from the contact form — filter by topic, search, reply or call." />
      <MessagesList messages={rows.map((m) => ({ ...m, createdAt: m.createdAt.toISOString() }))} />
    </>
  );
}
