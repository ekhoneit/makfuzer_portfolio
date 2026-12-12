/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight, FileText, Mic, Video, Headphones } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import type { Insight } from "@/types/portfolio";

const KIND_ICON = { Article: FileText, Interview: Mic, Talk: Video, Podcast: Headphones } as const;

export default function Insights({ items }: { items: Insight[] }) {
  if (items.length === 0) return null;
  return (
    <section id="insights" className="section">
      <div className="container">
        <SectionHeading kicker="Insights & media" title="Thoughts on" accent="growth & leadership" desc="Articles, interviews, talks and podcasts." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => {
            const Icon = KIND_ICON[p.kind as keyof typeof KIND_ICON] ?? FileText;
            const inner = (
              <>
                <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-navy to-[#070c18]">
                  {p.cover ? (
                    <img src={p.cover} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="grid h-full place-items-center">
                      <Icon size={34} className="text-gold/70" />
                    </div>
                  )}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#070c18]/80 px-3 py-1 text-[11px] font-semibold text-[#ecd294] backdrop-blur">
                    <Icon size={12} /> {p.kind}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-muted">{[p.source, p.date].filter(Boolean).join(" · ")}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug transition group-hover:text-gold">{p.title}</h3>
                  {p.excerpt && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{p.excerpt}</p>}
                  {p.url && (
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-gold">
                      Read more <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  )}
                </div>
              </>
            );
            return (
              <Reveal key={p.id} delay={0.05 * (i % 3)} className="card card-hover group flex flex-col overflow-hidden">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex flex-1 flex-col">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
