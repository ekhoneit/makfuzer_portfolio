"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import { deleteItem, saveItem, toggleItem } from "@/app/admin_panel/actions/content";
import type { Kind } from "@/lib/kinds";
import { Field, Status, Toggle } from "./ui";
import ImageUpload from "./ImageUpload";

type Folder = "profile" | "ventures" | "clients" | "testimonials" | "insights";
type Value = string | number | boolean;

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "image" | "select" | "toggle";
  options?: readonly string[];
  folder?: Folder;
  placeholder?: string;
  hint?: string;
  wide?: boolean;
  defaultValue?: Value;
};

/** A quick on/off button on each row (e.g. publish, feature, highlight). */
export type QuickToggle = { field: string; kind: "visibility" | "star"; label: string };

type Row = { id: string } & Record<string, Value>;

export default function CrudList({
  kind,
  items,
  fields,
  titleKey,
  subtitleKeys = [],
  thumbKey,
  quickToggles = [],
  addLabel = "Add new",
}: {
  kind: Kind;
  items: Row[];
  fields: FieldDef[];
  titleKey: string;
  subtitleKeys?: string[];
  thumbKey?: string;
  quickToggles?: QuickToggle[];
  addLabel?: string;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [draft, setDraft] = useState<Record<string, Value>>({});
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const blank = () =>
    Object.fromEntries(
      fields.map((f) => [
        f.name,
        f.defaultValue ??
          (f.type === "number" ? items.length : f.type === "toggle" ? false : f.type === "select" ? f.options?.[0] ?? "" : ""),
      ])
    );

  const open = (row?: Row) => {
    setMsg(null);
    setEditing(row ? row.id : "new");
    setDraft(row ? { ...row } : blank());
  };

  const set = (name: string, v: Value) => setDraft((d) => ({ ...d, [name]: v }));

  const run = (fn: () => ReturnType<typeof saveItem>, ok: string, close = false) =>
    start(async () => {
      const res = await fn();
      if (res.ok) {
        setMsg({ type: "ok", text: ok });
        if (close) setEditing(null);
        router.refresh();
      } else setMsg({ type: "err", text: res.error });
    });

  const save = () => {
    const input = Object.fromEntries(fields.map((f) => [f.name, draft[f.name] ?? ""]));
    run(() => saveItem(kind, editing === "new" ? null : editing, input), "Saved — live on the site.", true);
  };

  const remove = (id: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    run(() => deleteItem(kind, id), "Deleted.");
  };

  const input = (f: FieldDef) => {
    const val = draft[f.name];
    switch (f.type) {
      case "image":
        return (
          <ImageUpload
            compact={f.folder !== "insights"}
            maxSide={f.folder === "insights" ? 1600 : 512}
            folder={f.folder ?? "clients"}
            value={String(val ?? "")}
            onChange={(url) => set(f.name, url)}
          />
        );
      case "textarea":
        return <textarea rows={4} className="input" placeholder={f.placeholder} value={String(val ?? "")} onChange={(e) => set(f.name, e.target.value)} />;
      case "select":
        return (
          <select className="input" value={String(val ?? "")} onChange={(e) => set(f.name, e.target.value)}>
            {f.options?.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        );
      case "toggle":
        return <Toggle checked={Boolean(val)} onChange={(v) => set(f.name, v)} label={f.placeholder ?? f.label} />;
      default:
        return (
          <input
            type={f.type === "number" ? "number" : "text"}
            className="input"
            placeholder={f.placeholder}
            value={String(val ?? "")}
            onChange={(e) => set(f.name, f.type === "number" ? Number(e.target.value) : e.target.value)}
          />
        );
    }
  };

  const form = (
    <div className="card space-y-4 border-gold/40 p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}>
            {f.type === "toggle" ? <div className="pt-6">{input(f)}</div> : <Field label={f.label} hint={f.hint}>{input(f)}</Field>}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button onClick={save} disabled={pending} className="btn-primary h-9 text-[13px]">
          {pending ? "Saving…" : "Save"}
        </button>
        <button onClick={() => setEditing(null)} className="btn-ghost h-9 text-[13px]">
          <X size={14} /> Cancel
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex min-h-9 items-center justify-between gap-3">
        <Status msg={msg} />
        {editing !== "new" && (
          <button onClick={() => open()} className="btn-primary ml-auto h-9 text-[13px]">
            <Plus size={14} /> {addLabel}
          </button>
        )}
      </div>
      {editing === "new" && form}
      {items.length === 0 && editing !== "new" && (
        <p className="card p-10 text-center text-sm text-muted">Nothing here yet — this section stays hidden on the site until you add something.</p>
      )}
      {items.map((row) =>
        editing === row.id ? (
          <div key={row.id}>{form}</div>
        ) : (
          <div
            key={row.id}
            className={`card flex items-center gap-4 p-4 ${quickToggles.some((t) => t.kind === "visibility" && !row[t.field]) ? "opacity-55" : ""}`}
          >
            <span className="w-8 shrink-0 text-xs text-muted">#{String(row.order)}</span>
            {thumbKey &&
              (row[thumbKey] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={String(row[thumbKey])} alt="" className="h-10 w-10 shrink-0 rounded-lg border border-line object-cover" />
              ) : (
                <span className="h-10 w-10 shrink-0 rounded-lg border border-dashed border-line" />
              ))}
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 truncate font-medium">
                {String(row[titleKey])}
                {quickToggles.some((t) => t.kind === "star" && row[t.field]) && <Star size={12} className="shrink-0 fill-gold text-gold" />}
              </p>
              {subtitleKeys.length > 0 && (
                <p className="truncate text-sm text-muted">{subtitleKeys.map((k) => row[k]).filter(Boolean).join(" · ")}</p>
              )}
            </div>
            {quickToggles.map((t) => (
              <button
                key={t.field}
                title={t.label}
                disabled={pending}
                onClick={() => run(() => toggleItem(kind, row.id, t.field, !row[t.field]), "Updated.")}
                className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-ink/5 hover:text-gold"
              >
                {t.kind === "star" ? (
                  <Star size={14} className={row[t.field] ? "fill-gold text-gold" : ""} />
                ) : row[t.field] ? (
                  <Eye size={14} />
                ) : (
                  <EyeOff size={14} />
                )}
              </button>
            ))}
            <button onClick={() => open(row)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-ink/5 hover:text-fg" aria-label="Edit">
              <Pencil size={14} />
            </button>
            <button onClick={() => remove(row.id)} disabled={pending} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-red-500/10 hover:text-red-500" aria-label="Delete">
              <Trash2 size={14} />
            </button>
          </div>
        )
      )}
    </div>
  );
}
