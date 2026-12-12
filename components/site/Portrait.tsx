import Image from "next/image";
import { canOptimize } from "@/lib/images";

export const initialsOf = (name: string) =>
  name
    .replace(/^(md|mr|mrs|dr)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/**
 * Profile photo, or — until a real photo is uploaded from the admin panel —
 * a drawn placeholder (silhouette + monogram). No stock/random imagery.
 */
export default function Portrait({
  src,
  name,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  name: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        fill
        priority={priority}
        sizes={sizes}
        unoptimized={!canOptimize(src)}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div role="img" aria-label={`${name} — photo coming soon`} className={`absolute inset-0 ${className}`}>
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#13213f" />
            <stop offset="1" stopColor="#070c18" />
          </linearGradient>
          <linearGradient id="pgold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ecd294" />
            <stop offset="0.55" stopColor="#d6b262" />
            <stop offset="1" stopColor="#b28c3e" />
          </linearGradient>
          <radialGradient id="pglow" cx="0.5" cy="0.3" r="0.6">
            <stop offset="0" stopColor="#d6b262" stopOpacity="0.28" />
            <stop offset="1" stopColor="#d6b262" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="500" fill="url(#pbg)" />
        <rect width="400" height="500" fill="url(#pglow)" />
        {/* silhouette */}
        <g fill="#c9d4ee" fillOpacity="0.13">
          <circle cx="200" cy="200" r="78" />
          <path d="M60 500c0-96 63-170 140-170s140 74 140 170z" />
        </g>
        <g fill="none" stroke="url(#pgold)" strokeOpacity="0.55" strokeWidth="1.5">
          <circle cx="200" cy="200" r="78" />
          <path d="M60 500c0-96 63-170 140-170s140 74 140 170" />
        </g>
      </svg>
      <span className="absolute bottom-5 right-5 grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-[#070c18]/80 font-display text-lg font-semibold text-gold backdrop-blur">
        {initialsOf(name)}
      </span>
    </div>
  );
}
