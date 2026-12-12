import { getMessages } from "@/lib/server/admin-data";
import { requireAdmin } from "@/lib/server/admin";
import MessagesList from "@/components/admin/MessagesList";
import { PageHeader } from "@/components/admin/ui";

export default async function MessagesPage() {
  const [, rows] = await Promise.all([requireAdmin(), getMessages()]);
  return (
    <>
      <PageHeader title="Inbox" desc="Enquiries from the contact form — filter by topic, search, reply or call." />
      <MessagesList messages={rows} />
    </>
  );
}
