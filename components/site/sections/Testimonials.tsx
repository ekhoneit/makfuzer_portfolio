/* eslint-disable @next/next/no-img-element */
import { Quote } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import { initialsOf } from "../Portrait";
import type { Testimonial } from "@/types/portfolio";

export default function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section id="testimonials" className="section relative bg-surface/40">
      <div className="container">
        <SectionHeading center kicker="Testimonials" title="What partners" accent="say" />
        <div className={`grid gap-5 ${items.length === 1 ? "mx-auto max-w-3xl" : "md:grid-cols-2 lg:grid-cols-3"}`}>
          {items.map((t, i) => (
            <Reveal key={t.id} delay={0.05 * (i % 3)} className="card card-hover flex flex-col p-7">
              <Quote size={28} className="text-gold" />
              <blockquote className="mt-5 flex-1 font-display text-lg italic leading-relaxed text-fg/90">{t.quote}</blockquote>
              <div className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                {t.avatar ? (
                  <img src={t.avatar} alt="" className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                ) : (
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gold/15 text-sm font-bold text-gold">{initialsOf(t.name)}</span>
                )}
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{t.name}</span>
                  <span className="block truncate text-sm text-muted">{[t.position, t.company].filter(Boolean).join(", ")}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
