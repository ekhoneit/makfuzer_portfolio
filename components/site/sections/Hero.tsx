import { ArrowDown, CalendarDays, MapPin, Building2, Quote } from "lucide-react";
import Reveal from "../Reveal";
import Portrait from "../Portrait";
import SocialIcons from "../SocialIcons";
import type { Profile, Stat } from "@/types/portfolio";

export default function Hero({ profile, stats, ctaHref }: { profile: Profile; stats: Stat[]; ctaHref: string }) {
  const parts = profile.name.split(" ");
  const last = parts.pop();
  const external = ctaHref.startsWith("http");

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pt-40">
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0" />

      <div className="container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Arched portrait with orbiting ring */}
          <Reveal className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-none">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] border border-gold/30" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-full border border-gold/40 bg-navy shadow-[0_40px_90px_-35px_rgb(var(--gold)/0.55)]">
              <Portrait src={profile.avatar} name={profile.name} priority sizes="(max-width: 640px) 300px, 360px" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#070c18]/80 to-transparent" />
            </div>

            <div className="absolute -right-4 top-10 hidden animate-float rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-xl backdrop-blur sm:block lg:-right-10">
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Leading</p>
              <p className="font-display text-lg font-semibold text-gold">{profile.company}</p>
            </div>
            {profile.openTo && (
              <div className="absolute -left-4 bottom-12 hidden items-center gap-2 rounded-full border border-live/30 bg-surface/90 px-4 py-2 text-xs font-medium text-live shadow-xl backdrop-blur sm:flex lg:-left-10">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-live" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
                </span>
                Open to partnerships
              </div>
            )}
          </Reveal>

          <div className="text-center lg:text-left">
            <Reveal>
              <p className="kicker justify-center lg:justify-start">
                {profile.title} · {profile.company}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.2rem)] font-semibold leading-[1.02]">
                {parts.join(" ")} <em className="text-gold-gradient font-medium">{last}</em>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg/75 md:text-xl lg:mx-0">{profile.headline}</p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted lg:justify-start">
                <span className="inline-flex items-center gap-2">
                  <Building2 size={15} className="text-gold" /> {profile.title}, {profile.company}
                </span>
                {profile.location && (
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} className="text-gold" /> {profile.location}
                  </span>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a href={ctaHref} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn-gold">
                  <CalendarDays size={16} /> Book a meeting
                </a>
                <a href="#journey" className="btn-outline group">
                  My journey <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
                </a>
              </div>
              <SocialIcons socials={profile.socials} className="mt-6 justify-center lg:justify-start" />
            </Reveal>

            {profile.quote && (
              <Reveal delay={0.25}>
                <figure className="mx-auto mt-10 flex max-w-xl items-start gap-3 border-l-2 border-gold/60 pl-4 text-left lg:mx-0">
                  <Quote size={18} className="mt-1 shrink-0 text-gold" />
                  <blockquote className="font-display text-lg italic leading-snug text-fg/85">{profile.quote}</blockquote>
                </figure>
              </Reveal>
            )}
          </div>
        </div>

        {stats.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-gold/25 bg-gold/15 md:mt-28 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.id} className="bg-surface px-6 py-7 text-center md:py-9">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-gold-gradient font-display text-4xl font-semibold md:text-5xl">{s.value}</dd>
                  <dd className="mt-2 text-[13px] leading-snug text-muted md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
