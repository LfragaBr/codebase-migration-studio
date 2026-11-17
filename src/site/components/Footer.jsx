import { Link } from "@/site/router";
import { Cross, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";
import { site } from "@/site/data/site";

const nav = [
  { to: "/", label: "Tela Inicial", end: true },
  { to: "/programacoes", label: "Programações" },
  { to: "/ministerios", label: "Ministérios" },
  { to: "/sociedades", label: "Sociedades Internas" },
  { to: "/acoes-sociais", label: "Ações Sociais" },
  { to: "/eventos", label: "Eventos" },
  { to: "/quero-visitar", label: "Quero Visitar" },
  { to: "/endereco", label: "Endereço" },
  { to: "/quem-somos", label: "Quem Somos" },
  { to: "/nossa-fe", label: "Nossa Doutrina Reformada" },
];

export const Footer = () => (
  <footer className="bg-pine text-clara" data-testid="site-footer">
    <div className="container-x grid grid-cols-1 gap-12 py-16 sm:py-20 md:grid-cols-12">
      <div className="md:col-span-5">
        <Logo tone="text-clara" />
        <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-clara/70">
          Uma igreja da tradição reformada em Vilar dos Teles, São João de Meriti — parte da Igreja
          Presbiteriana do Brasil, fiel às Escrituras desde a origem da denominação.
        </p>
        <p className="mt-6 flex items-center gap-3 font-display text-xl italic text-gold">
          <Cross size={16} aria-hidden="true" /> {site.lema}
        </p>
      </div>

      <nav className="md:col-span-3" aria-label="Rodapé — navegação">
        <p className="eyebrow mb-5">Navegação</p>
        <ul className="space-y-2.5">
          {nav.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                data-testid={`footer-link-${l.to.replace("/", "") || "inicio"}`}
                className="font-sans text-sm text-clara/80 transition-colors hover:text-gold"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="md:col-span-4">
        <p className="eyebrow mb-5">Cultos & contato</p>
        <ul className="space-y-3 font-sans text-sm text-clara/80">
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Domingo · Culto Matutino</span>
            <span className="font-mono text-gold">09h00</span>
          </li>
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Domingo · Escola Bíblica Dominical</span>
            <span className="font-mono text-gold">10h00</span>
          </li>
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Domingo · Culto Vespertino</span>
            <span className="font-mono text-gold">18h00</span>
          </li>
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Quarta · Culto da Família</span>
            <span className="font-mono text-gold">19h30</span>
          </li>
        </ul>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-clara/50">
          Programação provisória — confirmação em breve
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <WhatsAppButton variant="gold" testid="footer-whatsapp-button" className="!px-5 !py-2.5 text-[13px]">
            Fale com a igreja
          </WhatsAppButton>
          <span className="flex items-center gap-2 text-xs text-clara/60">
            <MapPin size={13} aria-hidden="true" /> {site.localidade}
          </span>
        </div>
      </div>
    </div>

    <div className="border-t border-clara/10">
      <div className="container-x flex flex-col items-start justify-between gap-3 py-6 font-sans text-xs text-clara/50 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {site.nome} · {site.denominacao}</p>
        <p>Portal com conteúdos provisórios aguardando a revisão da liderança.</p>
      </div>
    </div>
  </footer>
);
