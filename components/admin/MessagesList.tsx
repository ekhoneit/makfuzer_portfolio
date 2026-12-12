"use client";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Mail, MailOpen, Trash2, Reply, Phone, Building2, Search } from "lucide-react";
import { deleteMessage, setMessageRead } from "@/app/admin_panel/actions/content";

type Msg = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  topic: string;
  body: string;
  read: boolean;
  createdAt: string;
};

export default function MessagesList({ messages }: { messages: Msg[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [topic, setTopic] = useState("All");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [q, setQ] = useState("");
  const act = (fn: () => Promise<unknown>) =>
    start(async () => {
      await fn();
      router.refresh();
    });

  const topics = useMemo(() => ["All", ...Array.from(new Set(messages.map((m) => m.topic)))], [messages]);
  const shown = messages.filter(
    (m) =>
      (topic === "All" || m.topic === topic) &&
      (!onlyUnread || !m.read) &&
      (!q || `${m.name} ${m.email} ${m.company} ${m.body}`.toLowerCase().includes(q.toLowerCase()))
  );

  if (messages.length === 0) return <p className="card p-10 text-center text-sm text-muted">No messages yet.</p>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {topics.map((t) => (
          <button
            key={t}
            onClick={() => setTopic(t)}
            className={`rounded-full border px-3 py-1.5 text-xs transition ${topic === t ? "border-gold bg-gold/15 text-gold" : "border-line text-muted hover:text-fg"}`}
          >
            {t}
          </button>
        ))}
        <label className="ml-1 flex items-center gap-2 text-xs text-muted">
          <input type="checkbox" checked={onlyUnread} onChange={(e) => setOnlyUnread(e.target.checked)} className="accent-[rgb(var(--gold))]" />
          Unread only
        </label>
        <div className="relative ml-auto w-full sm:w-60">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="input h-9 py-0 pl-9 text-xs" />
        </div>
      </div>

      {shown.length === 0 && <p className="card p-8 text-center text-sm text-muted">No messages match this filter.</p>}

      <ul className="space-y-3">
        {shown.map((m) => (
          <li key={m.id} className={`card p-5 ${m.read ? "" : "border-gold/40"}`}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {!m.read && <span className="h-2 w-2 rounded-full bg-gold" />}
              <span className="font-semibold">{m.name}</span>
              <span className="rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold text-gold">{m.topic}</span>
              <span className="ml-auto text-[11px] text-muted">{new Date(m.createdAt).toLocaleString()}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5"><Mail size={12} /> {m.email}</span>
              {m.phone && <span className="inline-flex items-center gap-1.5"><Phone size={12} /> {m.phone}</span>}
              {m.company && <span className="inline-flex items-center gap-1.5"><Building2 size={12} /> {m.company}</span>}
            </div>
            {/* Rendered as plain text — React escapes it, so stored HTML can't execute */}
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-fg/85">{m.body}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: your ${m.topic.toLowerCase()} enquiry`)}`}
                className="btn-ghost h-8 px-3 text-xs"
              >
                <Reply size={12} /> Reply
              </a>
              {m.phone && (
                <a href={`tel:${m.phone.replace(/[^\d+]/g, "")}`} className="btn-ghost h-8 px-3 text-xs">
                  <Phone size={12} /> Call
                </a>
              )}
              <button disabled={pending} onClick={() => act(() => setMessageRead(m.id, !m.read))} className="btn-ghost h-8 px-3 text-xs">
                {m.read ? <><Mail size={12} /> Mark unread</> : <><MailOpen size={12} /> Mark read</>}
              </button>
              <button
                disabled={pending}
                onClick={() => confirm("Delete this message?") && act(() => deleteMessage(m.id))}
                className="btn-ghost h-8 px-3 text-xs text-red-500"
              >
                <Trash2 size={12} /> Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
