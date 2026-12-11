import { Reveal } from "./Reveal";

export const SectionHeading = ({ eyebrow, titulo, desc, align = "left", dark = false }) => (
  <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    {eyebrow && <p className="eyebrow mb-2 sm:mb-4">{eyebrow}</p>}
    <h2
      className={`font-display text-2xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.12] max-md:text-xl ${
        dark ? "text-clara" : "text-ink"
      }`}
    >
      {titulo}
    </h2>
    {desc && (
      <p className={`mt-3 text-sm sm:mt-5 sm:text-lg leading-relaxed max-md:mt-2 max-md:text-xs ${dark ? "text-clara/75" : "text-inkmid"}`}>
        {desc}
      </p>
    )}
    <span className={`mt-4 block h-px w-16 bg-gold sm:mt-6 max-md:mt-3 ${align === "center" ? "mx-auto" : ""}`} aria-hidden="true" />
  </Reveal>
);
