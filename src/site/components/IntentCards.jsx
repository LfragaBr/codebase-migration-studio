import { Link } from "@/site/router";
import { ArrowRight, DoorOpen, HeartHandshake } from "lucide-react";
import { Reveal } from "./Reveal";
import { SocietyEmblem } from "./SocietyEmblem";
import { sociedades } from "@/site/data/ministerios";

const caminhos = [
  {
    numero: "01",
    icone: HeartHandshake,
    titulo: "Quem Somos?",
    desc: "Conheça a história da igreja, a denominação, a liderança e nossa missão.",
    to: "/quem-somos",
    testid: "intent-card-quem-somos",
  },
  {
    numero: "02",
    emblemas: true,
    titulo: "Sociedades Internas",
    desc: "Crianças, adolescentes, jovens, mulheres e homens — cada faixa de vida tem seu lugar na igreja.",
    to: "/sociedades",
    testid: "intent-card-sociedades",
  },
  {
    numero: "03",
    icone: DoorOpen,
    titulo: "Quero visitar",
    desc: "Horários dos cultos, endereço e um roteiro honesto do seu primeiro domingo conosco.",
    to: "/quero-visitar",
    testid: "intent-card-visitar",
  },
];

export const IntentCards = () => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8 max-md:grid-cols-2 max-md:gap-2.5" data-testid="intent-cards">
    {caminhos.map((c, i) => (
      <Reveal key={c.to} delay={i * 0.12}>
        <Link
          to={c.to}
          data-testid={c.testid}
          className="group relative flex h-full flex-col border border-line bg-elevated p-8 transition-all max-md:p-3 duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-[0_24px_50px_-24px_rgba(27,59,43,0.45)]"
        >
          <span className="absolute left-0 top-0 h-0 w-full bg-gold transition-all duration-300 group-hover:h-[3px]" aria-hidden="true" />
          <div className="flex items-center justify-between gap-4">
            {c.emblemas ? (
              <span className="flex items-center gap-2.5" aria-hidden="true">
                {sociedades.map((s) => (
                  <span key={s.slug} className="block h-8 w-8 shrink-0">
                    <SocietyEmblem slug={s.slug} name={s.tituloCompleto} />
                  </span>
                ))}
              </span>
            ) : (
              <c.icone size={26} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
            )}
            <span className="font-mono text-xs tracking-[0.2em] text-inkmute">{c.numero}</span>
          </div>
          <h3 className="mt-8 font-display text-2xl font-semibold text-ink sm:text-[28px]">{c.titulo}</h3>
          <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-inkmid">{c.desc}</p>
          <span className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            Explorar caminho
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
          </span>
        </Link>
      </Reveal>
    ))}
  </div>
);
