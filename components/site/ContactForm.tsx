"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions/contact";

const TOPICS = ["Partnership", "Consulting", "Speaking", "Media", "General"] as const;

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, {});
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("Partnership");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  if (state.ok) {
    return (
      <div className="card flex min-h-[420px] flex-col items-center justify-center gap-3 p-10 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-live/15">
          <CheckCircle2 className="text-live" size={28} />
        </span>
        <p className="mt-2 font-display text-2xl font-semibold">Thank you — message received.</p>
        <p className="text-sm text-muted">You&apos;ll hear back personally, usually within two working days.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={action} className="card space-y-5 p-6 md:p-9">
      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">I&apos;d like to talk about</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setTopic(t)}
              aria-pressed={topic === t}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                topic === t ? "border-gold bg-gold text-[#0b1530] font-semibold" : "border-line text-fg/75 hover:border-gold/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <input type="hidden" name="topic" value={topic} />
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Full name *</span>
          <input name="name" required maxLength={100} autoComplete="name" className="input" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Email *</span>
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="input" placeholder="you@company.com" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Company / organization</span>
          <input name="organization" maxLength={120} autoComplete="organization" className="input" placeholder="Optional" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Phone</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className="input" placeholder="Optional" />
        </label>
      </div>

      {/* honeypot — hidden from humans */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <label className="block">
        <span className="mb-1.5 block text-xs text-muted">Message *</span>
        <textarea
          name="body"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          className="input resize-none"
          placeholder="A few lines about what you have in mind…"
          data-lenis-prevent
        />
      </label>
      {state.error && <p className="text-sm text-red-400">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-gold w-full sm:w-auto">
        {pending ? "Sending…" : "Send message"} <Send size={15} />
      </button>
    </form>
  );
}
