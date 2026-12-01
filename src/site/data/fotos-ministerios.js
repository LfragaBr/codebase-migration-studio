import preview1 from "@/assets/previa-video-1.jpg.asset.json";
import preview2 from "@/assets/previa-video-2.jpg.asset.json";
import preview3 from "@/assets/previa-video-3.jpg.asset.json";
import preview6 from "@/assets/previa-video-6.jpg.asset.json";

// Fotos de referência já disponíveis no projeto, não registros oficiais.
// Substitua url e alt por fotos próprias em cada ministério.
const referencias = [
  { url: preview2.url, alt: "Imagem de referência de adoração" },
  { url: preview1.url, alt: "Imagem de referência da vida cristã" },
  { url: preview6.url, alt: "Imagem de referência de oração" },
  { url: preview3.url, alt: "Imagem de referência de fé" },
];

export const fotosMinisterios = {
  "grupo-de-louvor": [...referencias],
  midias: [...referencias],
  transmissao: [...referencias],
  "tecnica-de-som": [...referencias],
  "comissao-de-eventos": [...referencias],
  coral: [...referencias],
};