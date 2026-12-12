import { Award, Mic2, Newspaper, BadgeCheck, ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import type { Achievement } from "@/types/portfolio";

const KIND_ICON = { Award, Speaking: Mic2, Feature: Newspaper, Certification: BadgeCheck } as const;

export default function Recognition({ items }: { items: Achievement[] }) {
  if (items.length === 0) return null;
  return (
    <section id="recognition" className="section">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            kicker="Recognition"
            title="Awards, talks &"
            accent="features"
            desc="Moments where the work was recognised — on stage, in print and by the industry."
          />
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {items.map((a, i) => {
            const Icon = KIND_ICON[a.kind as keyof typeof KIND_ICON] ?? Award;
            const body = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Icon size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">{a.kind}</span>
                    {a.year && <span className="text-xs text-muted">{a.year}</span>}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold transition group-hover:text-gold">{a.title}</h3>
                  {a.issuer && <p className="text-sm text-fg/70">{a.issuer}</p>}
                  {a.description && <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.description}</p>}
                </div>
                {a.url && <ArrowUpRight size={18} className="mt-1 shrink-0 text-muted transition group-hover:text-gold" />}
              </>
            );
            return (
              <Reveal as="li" key={a.id} delay={0.04 * i}>
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="group flex gap-5 py-7">
                    {body}
                  </a>
                ) : (
                  <div className="group flex gap-5 py-7">{body}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
