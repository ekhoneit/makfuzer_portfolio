"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  BarChart3,
  Route,
  Lightbulb,
  Building2,
  Trophy,
  MessageSquareQuote,
  Newspaper,
  Handshake,
  Inbox,
} from "lucide-react";

const GROUPS = [
  {
    label: "Overview",
    items: [
      { href: "/admin_panel", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin_panel/messages", label: "Inbox", icon: Inbox },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin_panel/profile", label: "Profile", icon: UserRound },
      { href: "/admin_panel/stats", label: "Highlight numbers", icon: BarChart3 },
      { href: "/admin_panel/journey", label: "Journey", icon: Route },
      { href: "/admin_panel/expertise", label: "Expertise", icon: Lightbulb },
      { href: "/admin_panel/ventures", label: "Ventures", icon: Building2 },
      { href: "/admin_panel/recognition", label: "Recognition", icon: Trophy },
      { href: "/admin_panel/testimonials", label: "Testimonials", icon: MessageSquareQuote },
      { href: "/admin_panel/insights", label: "Insights", icon: Newspaper },
      { href: "/admin_panel/clients", label: "Clients", icon: Handshake },
    ],
  },
];

export default function AdminNav({ unread }: { unread: number }) {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col md:gap-5">
      {GROUPS.map((g) => (
        <div key={g.label} className="flex gap-1 md:flex-col">
          <p className="hidden px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/70 md:block">{g.label}</p>
          {g.items.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin_panel" ? path === href : path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition ${
                  active ? "bg-gold/15 text-gold" : "text-muted hover:bg-ink/5 hover:text-fg"
                }`}
              >
                <Icon size={15} />
                {label}
                {label === "Inbox" && unread > 0 && (
                  <span className="ml-auto rounded-full bg-gold px-1.5 text-[10px] font-bold text-[#0b1530]">{unread}</span>
                )}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
