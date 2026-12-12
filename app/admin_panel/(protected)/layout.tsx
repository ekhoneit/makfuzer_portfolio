import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { requireAdmin } from "@/lib/server/admin";
import { getUnreadCount } from "@/lib/server/admin-data";
import { logoutAction } from "../actions/auth";
import AdminNav from "@/components/admin/AdminNav";
import ThemeToggle from "@/components/ThemeToggle";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const [session, unread] = await Promise.all([requireAdmin(), getUnreadCount().catch(() => 0)]);

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="relative border-b border-line bg-surface/70 md:sticky md:top-0 md:h-dvh md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex h-full flex-col overflow-y-auto p-4">
          <Link href="/admin_panel" className="mb-6 flex items-center gap-3 px-2">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/60 font-display text-xs font-bold text-gold">MR</span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Makfuzer Rahman</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-muted">Site admin</span>
            </span>
          </Link>
          <ThemeToggle className="absolute right-4 top-4 md:static md:mb-5 md:ml-2" />
          <AdminNav unread={unread} />
          <div className="mt-auto hidden space-y-1 border-t border-line pt-4 md:block">
            <p className="truncate px-2 text-xs text-muted">{session.user.email}</p>
            <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted hover:bg-ink/5 hover:text-fg">
              <ExternalLink size={14} /> View site
            </a>
            <form action={logoutAction}>
              <button className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-red-500 hover:bg-red-500/10">
                <LogOut size={14} /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-end gap-4 border-b border-line px-4 py-2 md:hidden">
          <a href="/" target="_blank" className="flex items-center gap-1.5 text-xs text-muted">
            <ExternalLink size={12} /> View site
          </a>
          <form action={logoutAction}>
            <button className="flex items-center gap-1.5 text-xs text-red-500">
              <LogOut size={12} /> Sign out
            </button>
          </form>
        </div>
        <main className="mx-auto max-w-5xl p-5 md:p-10">{children}</main>
      </div>
    </div>
  );
}
