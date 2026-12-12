import { Star } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import type { Milestone } from "@/types/portfolio";

/** Zig-zag career timeline: newest at the top, gold spine down the middle on desktop. */
export default function Journey({ items }: { items: Milestone[] }) {
  if (items.length === 0) return null;
  return (
    <section id="journey" className="section relative bg-surface/40">
      <div className="container">
        <SectionHeading
          center
          kicker="The journey"
          title="From marketer to"
          accent="Managing Director"
          desc="Every step taught something the next one needed."
        />

        <ol className="relative mx-auto max-w-5xl">
          <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-1/2" />
          {items.map((m, i) => {
            const right = i % 2 === 1;
            return (
              <Reveal as="li" key={m.id} delay={0.04 * i} className="relative grid pb-12 last:pb-0 md:grid-cols-2 md:gap-16">
                <span
                  aria-hidden
                  className={`absolute left-[19px] top-1 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border md:left-1/2 ${
                    m.highlight ? "border-gold bg-gold text-[#0b1530]" : "border-gold/50 bg-bg text-gold"
                  }`}
                >
                  {m.highlight ? <Star size={15} className="fill-current" /> : <span className="h-2 w-2 rounded-full bg-gold" />}
                </span>

                <div className={`pl-14 md:pl-0 ${right ? "md:col-start-2" : "md:text-right"}`}>
                  <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                    {m.year}
                  </span>
                  <div className={`card card-hover mt-4 p-6 text-left ${m.highlight ? "border-gold/40" : ""}`}>
                    <h3 className="font-display text-xl font-semibold md:text-2xl">{m.title}</h3>
                    {m.organization && <p className="mt-1 text-sm font-medium text-gold">{m.organization}</p>}
                    {m.description && <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.description}</p>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
