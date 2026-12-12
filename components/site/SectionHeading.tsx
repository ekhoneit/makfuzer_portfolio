import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  accent,
  desc,
  center,
}: {
  kicker: string;
  title: string;
  accent?: string;
  desc?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className={`kicker ${center ? "justify-center" : ""}`}>{kicker}</p>
      <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.08]">
        {title} {accent && <em className="text-gold-gradient font-medium">{accent}</em>}
      </h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{desc}</p>}
    </Reveal>
  );
}
