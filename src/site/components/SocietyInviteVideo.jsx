import { Play } from "lucide-react";

// Painel reservado: os vídeos de convite serão adicionados posteriormente.
export const SocietyInviteVideo = ({ nome }) => (
  <div
    data-testid="sociedade-video-convite"
    role="img"
    aria-label={`Espaço reservado para o vídeo de convite da ${nome}`}
    className="flex aspect-[4/3] max-h-[240px] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border border-gold/30 bg-surface/80 px-4 text-center backdrop-blur-sm sm:gap-3"
  >
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold sm:h-12 sm:w-12" aria-hidden="true">
      <Play size={18} strokeWidth={1.5} />
    </span>
    <div>
      <p className="font-display text-base font-semibold text-ink sm:text-lg">
        Conheça a {nome}
      </p>
      <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-inkmute">
        Vídeo de convite · em breve
      </p>
    </div>
  </div>
);
