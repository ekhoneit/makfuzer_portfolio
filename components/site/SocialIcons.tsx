import { FaLinkedinIn, FaFacebookF, FaXTwitter, FaInstagram, FaYoutube, FaGlobe } from "react-icons/fa6";
import type { Socials } from "@/types/portfolio";

const ICONS = {
  linkedin: { Icon: FaLinkedinIn, label: "LinkedIn" },
  facebook: { Icon: FaFacebookF, label: "Facebook" },
  twitter: { Icon: FaXTwitter, label: "X / Twitter" },
  instagram: { Icon: FaInstagram, label: "Instagram" },
  youtube: { Icon: FaYoutube, label: "YouTube" },
  website: { Icon: FaGlobe, label: "Website" },
} as const;

export default function SocialIcons({ socials, className = "" }: { socials: Socials; className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((key) => {
        const url = socials[key];
        if (!url) return null;
        const { Icon, label } = ICONS[key];
        return (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg/75 transition hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
          >
            <Icon size={14} />
          </a>
        );
      })}
    </div>
  );
}
