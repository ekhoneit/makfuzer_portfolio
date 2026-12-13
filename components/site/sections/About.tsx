import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "../Reveal";
import type { Profile } from "@/types/portfolio";

export default function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="section relative">
      <div className="container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="kicker">About</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.08]">
            A marketer at heart, <em className="text-gold-gradient font-medium">a builder by choice.</em>
          </h2>
          {/* Only his own words: no fallback quote is invented when none is set. */}
          {profile.quote && (
            <div className="relative mt-10 overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-navy to-[#070c18] p-8 text-[#eaeef6] md:p-10">
              <span aria-hidden className="absolute -right-2 -top-10 font-display text-[11rem] leading-none text-gold/15">&ldquo;</span>
              <p className="relative font-display text-2xl italic leading-snug md:text-[1.7rem]">{profile.quote}</p>
              <p className="relative mt-6 text-sm text-gold">— {profile.name}</p>
            </div>
          )}
        </Reveal>

        <div>
          <Reveal delay={0.05}>
            <p className="text-lg leading-relaxed text-fg/85 md:text-xl">{profile.bio}</p>
          </Reveal>
          {profile.story && (
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-muted">{profile.story}</p>
            </Reveal>
          )}

          {profile.expertiseTags.length > 0 && (
            <Reveal delay={0.15}>
              <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Known for</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.expertiseTags.map((t) => (
                  <li key={t} className="tag border-gold/25">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-outline">
                <Mail size={15} /> {profile.email}
              </a>
              {profile.profileUrl && (
                <a href={profile.profileUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Download profile <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
