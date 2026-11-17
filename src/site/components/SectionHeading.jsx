import { Reveal } from "./Reveal";

export const SectionHeading = ({ eyebrow, titulo, desc, align = "left", dark = false }) => (
  <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
    <h2
      className={`font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.12] ${
        dark ? "text-clara" : "text-ink"
      }`}
    >
      {titulo}
    </h2>
    {desc && (
      <p className={`mt-5 text-base sm:text-lg leading-relaxed ${dark ? "text-clara/75" : "text-inkmid"}`}>
        {desc}
      </p>
    )}
    <span className={`mt-6 block h-px w-16 bg-gold ${align === "center" ? "mx-auto" : ""}`} aria-hidden="true" />
  </Reveal>
);
