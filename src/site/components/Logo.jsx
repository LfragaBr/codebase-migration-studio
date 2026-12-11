// Marca tipográfica baseada no logo oficial "† ipcvt ·"
// (cruz + wordmark serifado em caixa baixa + ponto dourado).
// Funciona sobre fundos escuros e claros.

export const Logo = ({ className = "", tone = "", comNome = true }) => (
  <span className={`inline-flex items-end gap-3 ${className}`}>
    <span className={`flex items-baseline leading-none ${tone}`}>
      <span className="font-display text-[38px] font-bold text-gold sm:text-[42px] max-md:text-[32px]">†</span>
      <span className="font-display -ml-0.5 text-[30px] font-bold tracking-tight sm:text-[34px] max-md:text-[25px]">
        ipcvt
      </span>
      <span className="font-display text-[30px] font-bold text-gold sm:text-[34px] max-md:text-[25px]">.</span>
    </span>
    {comNome && (
      <span className="hidden flex-col leading-tight pb-[5px] text-left sm:flex">
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] opacity-70">
          Igreja Presbiteriana do Brasil
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] opacity-70">
          Central de Vilar dos Teles
        </span>
      </span>
    )}
  </span>
);
