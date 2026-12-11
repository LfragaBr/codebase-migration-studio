import { Cross } from "lucide-react";

// Fita editorial lenta — as "5 Solas" em movimento contínuo.
export const Marquee = () => {
  const frases = [
    "Soli Deo Gloria",
    "Sola Scriptura",
    "Sola Fide",
    "Sola Gratia",
    "Solus Christus",
    "Soli Deo Gloria",
  ];
  const fila = (ariaHidden) => (
    <div aria-hidden={ariaHidden} className="flex w-max shrink-0 items-center gap-10 pr-10">
      {frases.map((f, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className="font-display text-xl sm:text-2xl italic tracking-wide max-md:text-base">{f}</span>
          <Cross size={15} className="text-gold shrink-0" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-gold/25 bg-pine py-4 text-clara sm:py-5 max-md:py-2.5">
      <div className="flex w-max animate-marquee">
        {fila(false)}
        {fila(true)}
      </div>
    </div>
  );
};
