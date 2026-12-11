import { useState } from "react";

const ENDERECO =
  "R. Venância Oliveira dos Santos, 289 - Vilar dos Teles, São João de Meriti - RJ, 25560-670";

const destinos = {
  googleMaps:
    "https://www.google.com/maps/dir/?api=1&destination=-22.77344,-43.36319&travelmode=driving",
  waze: "https://waze.com/ul?ll=-22.77344,-43.36319&navigate=yes",
  uber:
    "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=-22.77344&dropoff[longitude]=-43.36319&dropoff[nickname]=Igreja%20Presbiteriana%20Central&dropoff[formatted_address]=R.%20Ven%C3%A2ncia%20Oliveira%20dos%20Santos%2C%20289%20-%20Vilar%20dos%20Teles%2C%20S%C3%A3o%20Jo%C3%A3o%20de%20Meriti%20-%20RJ",
};

const IconeGoogleMaps = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
    <path d="M12 22s8-7.1 8-13A8 8 0 0 0 4 9c0 5.9 8 13 8 13Z" fill="#34A853" />
    <path d="M4 9a8 8 0 0 1 14.3-4.9L12 13.2 4.4 9.8A8 8 0 0 1 4 9Z" fill="#4285F4" />
    <path d="M12 22s8-7.1 8-13a8 8 0 0 0-1.7-4.9L12 13.2Z" fill="#FBBC04" />
    <path d="M12 22 4.4 9.8A8 8 0 0 0 4 9c0 5.9 8 13 8 13Z" fill="#EA4335" />
    <circle cx="12" cy="9" r="3" fill="white" />
  </svg>
);

const IconeWaze = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
    <path d="M12 2.5c-5.1 0-9 3.6-9 8.2 0 2.1.8 3.9 2.2 5.2l-.8 3.3 3.5-1.2c1.2.5 2.6.8 4.1.8 5.1 0 9-3.6 9-8.2S17.1 2.5 12 2.5Z" fill="#33CCFF" stroke="currentColor" strokeWidth=".8" />
    <path d="M8.2 9.3a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Zm7.6 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z" fill="#10212A" />
    <path d="M8.3 12.2c1.9 2.1 5.5 2.1 7.4 0" stroke="#10212A" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M7 18.1c.8 1.8 2.5 3 4.6 3 1.8 0 3.3-.9 4.2-2.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const IconeUber = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="4" fill="currentColor" />
    <path d="M6 7h12v2.4H8.7v2.1H18v2.4H8.7V17H6V7Z" fill="#101A18" />
  </svg>
);

const Icone99 = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="6" fill="#F9D616" />
    <path d="M7.2 8.7a3.1 3.1 0 1 1 6.2 0v.6a3.1 3.1 0 0 1-3.1 3.1H8.8v-2.1h1.5a1 1 0 1 0-1-1V10H7.2V8.7Zm7.4 0a3.1 3.1 0 1 1 6.2 0v.6a3.1 3.1 0 0 1-3.1 3.1h-1.5v-2.1h1.5a1 1 0 1 0-1-1V10h-2.1V8.7Z" fill="#171717" />
  </svg>
);

const estiloBotao =
  "inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-noite/70 px-3 text-xs font-medium text-clara max-md:px-2 max-md:text-[11px] transition-colors hover:border-gold hover:text-gold cursor-pointer";

export function RouteButtons() {
  const [aviso99, setAviso99] = useState(false);

  const abrir99 = async () => {
    try {
      await navigator.clipboard.writeText(ENDERECO);
    } catch {
      // A abertura da loja continua disponível mesmo se a cópia for bloqueada.
    }

    setAviso99(true);
    const loja = /iPhone|iPad/i.test(navigator.userAgent)
      ? "https://apps.apple.com/br/app/99-táxi-e-transporte/id553663691"
      : "https://play.google.com/store/apps/details?id=com.taxis99";

    window.setTimeout(() => {
      window.open(loja, "_blank", "noopener,noreferrer");
    }, 800);
  };

  return (
    <div>
      <span className="block font-mono text-[11px] uppercase tracking-wider text-gold">
        Ver Rotas
      </span>
      <div className="mt-2.5 flex flex-wrap items-center gap-2 max-md:gap-1.5">
        <a
          href={destinos.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className={estiloBotao}
          aria-label="Abrir rota no Google Maps"
        >
          <IconeGoogleMaps />
          Google Maps
        </a>
        <a
          href={destinos.waze}
          target="_blank"
          rel="noopener noreferrer"
          className={estiloBotao}
          aria-label="Abrir rota no Waze"
        >
          <IconeWaze />
          Waze
        </a>
        <a
          href={destinos.uber}
          target="_blank"
          rel="noopener noreferrer"
          className={estiloBotao}
          aria-label="Solicitar viagem pelo Uber"
        >
          <IconeUber />
          Uber
        </a>
        <button
          type="button"
          onClick={abrir99}
          className={estiloBotao}
          aria-label="Copiar endereço e abrir a loja do aplicativo 99"
        >
          <Icone99 />
          99
        </button>
      </div>
      {aviso99 && (
        <p className="mt-2 text-xs text-gold" role="status" aria-live="polite">
          Endereço copiado! Cole no destino ao abrir o app da 99.
        </p>
      )}
    </div>
  );
}

export default RouteButtons;
