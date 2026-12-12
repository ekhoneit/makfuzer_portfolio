import { Mail, Phone, MapPin, CalendarDays, Building2 } from "lucide-react";
import Reveal from "../Reveal";
import ContactForm from "../ContactForm";
import SocialIcons from "../SocialIcons";
import type { Profile } from "@/types/portfolio";

export default function ContactSection({ profile }: { profile: Profile }) {
  const rows = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^\d+]/g, "")}` },
    { icon: Building2, label: "Company", value: profile.company, href: profile.companyUrl || undefined },
    profile.location && { icon: MapPin, label: "Based in", value: profile.location },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string }[];

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-0 rotate-180" />
      <div className="container relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="kicker">Contact</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.05]">
            Let&apos;s build something <em className="text-gold-gradient font-medium">worth talking about.</em>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            Partnerships, consulting, speaking invitations or media requests — every message is read personally.
          </p>

          <ul className="mt-10 space-y-4">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">{label}</span>
                  {href ? (
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-medium transition hover:text-gold">
                      {value}
                    </a>
                  ) : (
                    <span className="font-medium">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          {profile.bookingUrl && (
            <a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-gold mt-10">
              <CalendarDays size={16} /> Schedule a meeting
            </a>
          )}
          <SocialIcons socials={profile.socials} className="mt-8" />
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
