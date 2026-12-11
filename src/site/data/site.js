// ─────────────────────────────────────────────────────────────
// DADOS INSTITUCIONAIS — edite aqui para atualizar o portal.
// Itens marcados "provisorio: true" aguardam confirmação da
// liderança e aparecem com selo de conteúdo provisório no site.
// ─────────────────────────────────────────────────────────────

export const site = {
  nome: "Igreja Presbiteriana Central de Vilar dos Teles",
  nomeCurto: "IP Central de Vilar dos Teles",
  denominacao: "Igreja Presbiteriana do Brasil (IPB)",
  localidade: "Vilar dos Teles · São João de Meriti · RJ",
  lema: "Soli Deo Gloria",

  endereco: {
    linha1: "Igreja Presbiteriana Central em Vilar dos Teles",
    cidade: "Vilar dos Teles, São João de Meriti — RJ",
    mapsQuery: "Igreja Presbiteriana Central em Vilar dos Teles",
    // Embed padrão do Google Maps (sem chave de API), fixado pelas coordenadas do local.
    mapsEmbed: "https://www.google.com/maps?q=-22.7734395,-43.3632182&z=17&hl=pt-BR&output=embed",
    mapsUrl:
      "https://www.google.com/maps/place/Igreja+Presbiteriana+Central+em+Vilar+dos+Teles/@-22.7734395,-43.3657985,1155m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9965094b237b83:0xa5f1986f374682e5!8m2!3d-22.7734395!4d-43.3632182!16s%2Fg%2F11b6hqslf0",
    provisorio: true,
  },

  whatsapp: {
    // Substitua pelo número oficial com código do país e DDD (ex.: 5521912345678)
    numero: "5521000000000",
    display: "(21) 00000-0000",
    mensagem: "Olá! Visitei o portal da IP Central de Vilar dos Teles e gostaria de mais informações.",
    provisorio: true,
  },

  secretaria: {
    horario: "Horários da secretaria em confirmação pela liderança",
    provisorio: true,
  },

  redes: [
    { nome: "Instagram", url: "https://www.instagram.com/ipcvt/", provisorio: false },
    { nome: "YouTube", url: "https://www.youtube.com/@IPCVTIgrejaPresbiteriana", provisorio: false },
    { nome: "Facebook", url: "https://www.facebook.com/ipcvt?locale=pt_BR", provisorio: false },
  ],

  // Programação semanal — eventos fixos informados pelo cliente.
  programacaoSemanal: {
    provisorio: true,
    dias: [
      {
        dia: "Domingo",
        itens: [
          { hora: "09h00", nome: "Culto Matutino", descricao: "Culto de adoração e pregação, manhã de domingo." },
          { hora: "10h00", nome: "Escola Bíblica Dominical", descricao: "Estudo da Palavra para todas as idades." },
          { hora: "18h00", nome: "Culto Vespertino", descricao: "Culto de encerramento do domingo, à noite." },
        ],
      },
      {
        dia: "Segunda",
        itens: [
          {
            hora: "05h00",
            nome: "Café com Deus",
            descricao:
              "Encontro de oração e evangelhismo, antes do dia começar. Levando o evangelho aos feirantes locais",
            local: "Feira de Vilar dos Teles — atrás da igreja",
          },
        ],
      },
      {
        dia: "Terça",
        itens: [
          {
            hora: "08h00",
            nome: "Reunião de Oração da SAF",
            descricao: "Reunião de oração da Sociedade Auxiliadora Feminina, pela manhã. Toda terça-feira.",
          },
        ],
      },
      {
        dia: "Quarta",
        itens: [
          { hora: "19h30", nome: "Culto da Família", descricao: "Culto de meio de semana, para toda a família." },
        ],
      },
      {
        dia: "Quinta",
        itens: [
          {
            hora: "—",
            nome: "PGs — Pequenos Grupos",
            descricao: "Encontros dos Pequenos Grupos nas casas, conforme a agenda de cada grupo.",
          },
        ],
      },
    ],
  },

  midia: {
    // Canal oficial do YouTube da igreja
    canalUrl: "https://www.youtube.com/@IPCVTIgrejaPresbiteriana/featured",
    canalId: "UCTStCoaZBPHcZfp-c_RVqlg",

    // Vídeo de convite da tela inicial. Preencha UM dos campos:
    //   arquivo   -> URL de um vídeo mp4 (pode ser um arquivo anexado ao projeto)
    //   youtubeId -> id do vídeo no YouTube (a parte depois de watch?v=)
    // Enquanto os dois estiverem vazios, a tela inicial mostra o painel reservado.
    videoConvite: {
      arquivo: "",
      youtubeId: "",
      poster: "",
    },
  },
};

export const imagens = {
  hero: "https://images.unsplash.com/photo-1761393971608-4aff0c24bf54?crop=entropy&cs=srgb&fm=jpg&q=85",
  interior: "https://images.unsplash.com/photo-1565571008567-59a4987d6646?crop=entropy&cs=srgb&fm=jpg&q=85",
  comunidade: "https://images.unsplash.com/photo-1759127481171-30a27de310ad?crop=entropy&cs=srgb&fm=jpg&q=85",
  escritura: "https://images.unsplash.com/photo-1749743185998-9366c6869c08?crop=entropy&cs=srgb&fm=jpg&q=85",
  comunhao:
    "https://images.pexels.com/photos/39005127/pexels-photo-39005127.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  voluntarios1: "https://images.unsplash.com/photo-1789387900302-4f60396e0706?crop=entropy&cs=srgb&fm=jpg&q=85",
  voluntarios2:
    "https://images.pexels.com/photos/6646926/pexels-photo-6646926.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  voluntarios3:
    "https://images.pexels.com/photos/6994869/pexels-photo-6994869.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  cultoVigilia: "https://images.unsplash.com/photo-1697490251788-21888514f669?crop=entropy&cs=srgb&fm=jpg&q=85",
  cesta: "https://images.unsplash.com/photo-1787013940939-3187b3a51cc0?crop=entropy&cs=srgb&fm=jpg&q=85",
  servico: "https://images.unsplash.com/photo-1697490251825-0d6f7f3f7254?crop=entropy&cs=srgb&fm=jpg&q=85",
};

// Retratos da liderança — arquivos enviados para public/images/lideranca/.
export const imagensLideranca = {
  pastorado: "/images/lideranca/pastorado.jpg",
  presbiterato: "/images/lideranca/presbiterato.jpg",
  diaconato: "/images/lideranca/diaconato.jpg",
};
