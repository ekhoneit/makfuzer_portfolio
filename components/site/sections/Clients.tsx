/* eslint-disable @next/next/no-img-element */
import type { Client } from "@/types/portfolio";

/** "Trusted by" strip — logos if uploaded, otherwise the brand name in display type. */
export default function Clients({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null;
  const loop = clients.length < 8 ? [...clients, ...clients, ...clients] : clients;

  const item = (c: Client, i: number) => {
    const inner = c.logo ? (
      <img src={c.logo} alt={c.name} loading="lazy" className="h-9 w-auto max-w-[140px] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
    ) : (
      <span className="whitespace-nowrap font-display text-xl font-semibold text-fg/45 transition hover:text-gold">{c.name}</span>
    );
    return (
      <li key={`${c.id}-${i}`} className="flex shrink-0 items-center px-8 md:px-12">
        {c.url ? (
          <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={c.name}>
            {inner}
          </a>
        ) : (
          inner
        )}
      </li>
    );
  };

  return (
    <section aria-label="Clients and partners" className="border-y border-line bg-surface/50 py-10">
      <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
        Trusted by brands &amp; partners
      </p>
      <div className="mask-fade-x overflow-hidden">
        <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {loop.map(item)}
          {loop.map((c, i) => item(c, i + loop.length))}
        </ul>
      </div>
    </section>
  );
}
