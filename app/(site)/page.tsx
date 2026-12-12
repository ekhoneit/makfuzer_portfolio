import { getPortfolio } from "@/lib/server/content";
import Navbar, { type NavLink } from "@/components/site/Navbar";
import SocialIcons from "@/components/site/SocialIcons";
import Hero from "@/components/site/sections/Hero";
import Clients from "@/components/site/sections/Clients";
import About from "@/components/site/sections/About";
import Journey from "@/components/site/sections/Journey";
import ExpertiseSection from "@/components/site/sections/ExpertiseSection";
import Ventures from "@/components/site/sections/Ventures";
import Recognition from "@/components/site/sections/Recognition";
import Testimonials from "@/components/site/sections/Testimonials";
import Insights from "@/components/site/sections/Insights";
import ContactSection from "@/components/site/sections/ContactSection";

// Rendered per request from cached data (lib/server/content.ts): the Docker build
// has no database access, so nothing is baked in at build time. Admin saves
// expire the cache tag, so changes appear instantly.
export const dynamic = "force-dynamic";

export default async function Home() {
  const { profile, stats, milestones, expertise, ventures, achievements, testimonials, insights, clients } =
    await getPortfolio();

  // Only link to sections that have content.
  const links: NavLink[] = [
    { href: "#about", label: "About" },
    milestones.length && { href: "#journey", label: "Journey" },
    expertise.length && { href: "#expertise", label: "Expertise" },
    ventures.length && { href: "#ventures", label: "Ventures" },
    achievements.length && { href: "#recognition", label: "Recognition" },
    insights.length && { href: "#insights", label: "Insights" },
    { href: "#contact", label: "Contact" },
  ].filter(Boolean) as NavLink[];

  const ctaHref = profile.bookingUrl || "#contact";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    worksFor: { "@type": "Organization", name: profile.company, url: profile.companyUrl || undefined },
    email: `mailto:${profile.email}`,
    address: profile.location || undefined,
    sameAs: Object.values(profile.socials).filter(Boolean),
  };

  return (
    <>
      <Navbar name={profile.name} links={links} ctaHref={ctaHref} />
      <main>
        <Hero profile={profile} stats={stats} ctaHref={ctaHref} />
        <Clients clients={clients} />
        <About profile={profile} />
        <Journey items={milestones} />
        <ExpertiseSection items={expertise} />
        <Ventures items={ventures} />
        <Recognition items={achievements} />
        <Testimonials items={testimonials} />
        <Insights items={insights} />
        <ContactSection profile={profile} />
      </main>
      <footer className="border-t border-line bg-surface/50">
        <div className="container flex flex-col items-center gap-6 py-12 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-display text-2xl font-semibold">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">
              {profile.title}, <span className="text-gold">{profile.company}</span>
            </p>
          </div>
          <SocialIcons socials={profile.socials} />
        </div>
        <div className="border-t border-line">
          <p className="container py-5 text-center text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
