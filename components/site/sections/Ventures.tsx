/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import { initialsOf } from "../Portrait";
import type { Venture } from "@/types/portfolio";

function Logo({ v, big }: { v: Venture; big?: boolean }) {
  const size = big ? "h-20 w-20 text-2xl" : "h-14 w-14 text-base";
  return v.logo ? (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-2xl border border-line bg-white p-2 ${size}`}>
      <img src={v.logo} alt={`${v.name} logo`} className="h-full w-full object-contain" />
    </span>
  ) : (
    <span className={`grid shrink-0 place-items-center rounded-2xl border border-gold/40 bg-gold/10 font-display font-bold text-gold ${size}`}>
      {initialsOf(v.name.replace(/\.\w+$/, "")) || v.name[0]}
    </span>
  );
}

export default function Ventures({ items }: { items: Venture[] }) {
  if (items.length === 0) return null;
  const featured = items.filter((v) => v.featured);
  const rest = items.filter((v) => !v.featured);

  return (
    <section id="ventures" className="section relative bg-surface/40">
      <div className="container">
        <SectionHeading kicker="Ventures" title="Companies I" accent="build & lead" />

        <div className="space-y-5">
          {featured.map((v) => (
            <Reveal key={v.id} className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-navy via-[#0b1530] to-[#070c18] p-8 text-[#eaeef6] md:p-12">
              <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
              <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
                <Logo v={v} big />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ecd294]">Flagship · {v.period || "Present"}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{v.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#d6b262]">{v.role}</p>
                  {v.description && <p className="mt-4 max-w-2xl leading-relaxed text-[#b9c3da]">{v.description}</p>}
                </div>
                {v.url && (
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="btn-gold justify-self-start md:justify-self-end">
                    Visit site <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}

          {rest.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {rest.map((v, i) => (
                <Reveal key={v.id} delay={0.05 * i} className="card card-hover flex gap-5 p-6">
                  <Logo v={v} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold">{v.name}</h3>
                        <p className="text-sm text-gold">
                          {v.role}
                          {v.period && <span className="text-muted"> · {v.period}</span>}
                        </p>
                      </div>
                      {v.url && (
                        <a href={v.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${v.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-gold hover:text-gold">
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                    {v.description && <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.description}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
