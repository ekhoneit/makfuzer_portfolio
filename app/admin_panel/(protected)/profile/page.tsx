import { requireAdmin } from "@/lib/server/admin";
import { getAdminProfile } from "@/lib/server/admin-data";
import ProfileForm from "@/components/admin/ProfileForm";
import { PageHeader } from "@/components/admin/ui";

export default async function ProfilePage() {
  const [, profile] = await Promise.all([requireAdmin(), getAdminProfile()]);
  return (
    <>
      <PageHeader title="Profile" desc="Hero, about section, contact details and social links." />
      <ProfileForm initial={profile} />
    </>
  );
}
