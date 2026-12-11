import preview1 from "@/assets/previa-video-1.jpg.asset.json";
import preview2 from "@/assets/previa-video-2.jpg.asset.json";
import preview3 from "@/assets/previa-video-3.jpg.asset.json";
import preview6 from "@/assets/previa-video-6.jpg.asset.json";

// Imagens provisórias de referência. Substitua pelas fotos oficiais de cada sociedade.
const referencias = [
  { url: preview1.url, alt: "Foto de referência da comunidade cristã" },
  { url: preview6.url, alt: "Foto de referência de oração e comunhão" },
  { url: preview2.url, alt: "Foto de referência de adoração" },
  { url: preview3.url, alt: "Foto de referência de fé e convivência" },
];

export const fotosSociedades = {
  ucp: [...referencias],
  upa: [...referencias],
  ump: [...referencias],
  saf: [...referencias],
  uph: [...referencias],
};
