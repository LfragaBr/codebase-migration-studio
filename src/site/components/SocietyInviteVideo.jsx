import { Play } from "lucide-react";

// Painel reservado: os vídeos de convite serão adicionados posteriormente.
export const SocietyInviteVideo = ({ nome }) => (
  <div
    data-testid="sociedade-video-convite"
    role="img"
    aria-label={`Espaço reservado para o vídeo de convite da ${nome}`}
    className="mt-7 flex aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border border-gold/30 bg-surface/80 px-4 text-center backdrop-blur-sm sm:gap-4 max-md:max-h-[220px] max-md:gap-2"
  >
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold sm:h-14 sm:w-14" aria-hidden="true">
      <Play size={20} strokeWidth={1.5} />
    </span>
    <div>
      <p className="font-display text-lg font-semibold text-ink sm:text-xl max-md:text-sm">Conheça a {nome}</p>
      <p className="mt-1 font-mono text-[10px] uppercase text-inkmute">Vídeo de convite · em breve</p>
    </div>
  </div>
);