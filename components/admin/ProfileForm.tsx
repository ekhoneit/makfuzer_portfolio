"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveProfile } from "@/app/admin_panel/actions/content";
import type { Profile } from "@/types/portfolio";
import { Field, Status, Toggle, toList } from "./ui";
import ImageUpload from "./ImageUpload";

const SOCIALS = ["linkedin", "facebook", "twitter", "instagram", "youtube", "website"] as const;

export default function ProfileForm({ initial }: { initial: Profile }) {
  const router = useRouter();
  const [p, setP] = useState(initial);
  const [tags, setTags] = useState(initial.expertiseTags.join(", "));
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => setP((s) => ({ ...s, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    start(async () => {
      const socials = Object.fromEntries(SOCIALS.map((k) => [k, p.socials[k] ?? ""]));
      const res = await saveProfile({ ...p, expertiseTags: toList(tags), socials });
      setMsg(res.ok ? { type: "ok", text: "Profile saved — live on the site." } : { type: "err", text: res.error });
      if (res.ok) router.refresh();
    });
  };

  const text = (k: keyof Profile, label: string, hint?: string, placeholder?: string) => (
    <Field label={label} hint={hint}>
      <input className="input" placeholder={placeholder} value={String(p[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} />
    </Field>
  );
  const area = (k: keyof Profile, label: string, rows: number, hint?: string) => (
    <div className="sm:col-span-2">
      <Field label={label} hint={hint}>
        <textarea rows={rows} className="input" value={String(p[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} />
      </Field>
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-6">
      <section className="card grid gap-4 p-5 sm:grid-cols-2">
        <h2 className="text-sm font-semibold sm:col-span-2">Identity</h2>
        <div className="sm:col-span-2">
          <Field label="Profile photo" hint="empty = elegant placeholder">
            <ImageUpload folder="profile" maxSide={1200} value={p.avatar} onChange={(url) => set("avatar", url)} />
          </Field>
        </div>
        {text("name", "Full name")}
        {text("title", "Title", undefined, "Managing Director")}
        {text("company", "Company", undefined, "ekhone.com")}
        {text("companyUrl", "Company website", "optional", "https://ekhone.com")}
        {area("headline", "Headline", 2, "shown in the hero")}
        {area("quote", "Signature quote", 2, "hero + about card")}
        <div className="sm:col-span-2">
          <Toggle checked={p.openTo} onChange={(v) => set("openTo", v)} label="Show “Open to partnerships” badge" />
        </div>
      </section>

      <section className="card grid gap-4 p-5 sm:grid-cols-2">
        <h2 className="text-sm font-semibold sm:col-span-2">About</h2>
        {area("bio", "Bio", 5, "first paragraph")}
        {area("story", "The story", 5, "optional · second paragraph")}
        <div className="sm:col-span-2">
          <Field label="Known for" hint="comma separated tags">
            <input className="input" value={tags} onChange={(e) => setTags(e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="card grid gap-4 p-5 sm:grid-cols-2">
        <h2 className="text-sm font-semibold sm:col-span-2">Contact</h2>
        {text("email", "Public email")}
        {text("phone", "Phone", "optional")}
        {text("location", "Location")}
        {text("bookingUrl", "Meeting link", "Calendly etc. · optional", "https://calendly.com/…")}
        <div className="sm:col-span-2">{text("profileUrl", "Profile / bio PDF", "optional · “Download profile” button", "https://…")}</div>
      </section>

      <section className="card grid gap-4 p-5 sm:grid-cols-2">
        <h2 className="text-sm font-semibold sm:col-span-2">Social links</h2>
        {SOCIALS.map((k) => (
          <Field key={k} label={k[0].toUpperCase() + k.slice(1)} hint="optional">
            <input
              className="input"
              placeholder="https://…"
              value={p.socials[k] ?? ""}
              onChange={(e) => set("socials", { ...p.socials, [k]: e.target.value })}
            />
          </Field>
        ))}
      </section>

      <div className="sticky bottom-4 z-10 flex items-center gap-4 rounded-xl border border-line bg-bg/90 p-3 backdrop-blur">
        <button disabled={pending} className="btn-primary">{pending ? "Saving…" : "Save profile"}</button>
        <Status msg={msg} />
      </div>
    </form>
  );
}
