import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import { ICONS, type IconKey } from "@/lib/icons";
import type { Expertise } from "@/types/portfolio";

export default function ExpertiseSection({ items }: { items: Expertise[] }) {
  if (items.length === 0) return null;
  return (
    <section id="expertise" className="section">
      <div className="container">
        <SectionHeading
          kicker="Expertise"
          title="Where I"
          accent="add the most value"
          desc="A decade of hands-on marketing, turned into how I lead a company."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((e, i) => {
            const Icon = ICONS[e.icon as IconKey] ?? ICONS.target;
            return (
              <Reveal key={e.id} delay={0.05 * (i % 3)} className="card card-hover group overflow-hidden p-7">
                <span aria-hidden className="absolute right-6 top-5 font-display text-5xl font-semibold text-ink/[0.06] transition group-hover:text-gold/20">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-[#0b1530]">
                  <Icon size={21} />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">{e.title}</h3>
                {e.description && <p className="mt-3 text-[15px] leading-relaxed text-muted">{e.description}</p>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
