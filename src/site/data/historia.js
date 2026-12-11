// História e liderança — MARCOS LOCAIS SÃO PROVISÓRIOS.
// A liderança deve fornecer a história oficial, anos reais e nomes.
import { imagensLideranca } from "@/site/data/site";

export const historiaDenominacao = {
  titulo: "A história da nossa denominação",
  texto:
    "A Igreja Presbiteriana do Brasil nasceu em 1859, em São Paulo, com a chegada do missionário presbiteriano Ashbel Green Simonton. Daquele primeiro trabalho nasceu uma denominação nacional, fiel às Escrituras, organizada na tradição reformada e espalhada por todo o Brasil — incluindo a Baixada Fluminense.",
  provisorio: false,
};

export const linhaDoTempo = [
  {
    ano: "18XX",
    titulo: "Origem da igreja local",
    texto: "Marco provisório — aguardando a história oficial da igreja junto à liderança.",
    provisorio: true,
  },
  {
    ano: "19XX",
    titulo: "Construção do templo",
    texto: "Marco provisório — aguardando a história oficial da igreja junto à liderança.",
    provisorio: true,
  },
  {
    ano: "Hoje",
    titulo: "Uma igreja para o bairro",
    texto:
      "Minuta para revisão: hoje a IP Central de Vilar dos Teles reúne a comunidade para adoração, discipulado e serviço ao próximo em Vilar dos Teles.",
    provisorio: true,
  },
];

export const lideranca = {
  nota: "Nomes e retratos serão incluídos mediante aprovação da liderança.",
  cargos: [
    {
      cargo: "Pastorado",
      nome: "Rev. Eduardo Machado",
      imagemUrl: imagensLideranca.pastorado,
      imagemAlt: "Rev. Eduardo Machado — Pastorado",
      imagemLegenda: "Foto do Pastorado",
      descricao:
        "Responsável pela pregação da Palavra, ensino, administração dos sacramentos e cuidado pastoral do rebanho.",
      provisorio: true,
    },
    {
      cargo: "Conselho da Igreja",
      nome: "Presbiterato",
      imagemUrl: imagensLideranca.presbiterato,
      imagemAlt: "Conselho da Igreja — Presbiterato",
      imagemLegenda: "Foto do Presbiterato",
      descricao: "Presbíteros, com o pastor, governam a igreja local, cuidando do ensino, da disciplina e do rebanho.",
      provisorio: true,
    },
    {
      cargo: "Junta Diaconal",
      nome: "diaconato",
      imagemUrl: imagensLideranca.diaconato,
      imagemAlt: "Junta Diaconal — Diaconato",
      imagemLegenda: "Foto do Diaconato",
      descricao:
        "Diáconos organizam a diaconia da igreja: a assistência aos necessitados e o cuidado prático com a comunidade.",
      provisorio: true,
    },
  ],
};

export const missao = {
  nota: "Minuta para revisão e aprovação da liderança.",
  declaracao:
    "Glorificar a Deus anunciando o evangelho de Jesus Cristo, edificando a igreja na Palavra e servindo ao próximo em Vilar dos Teles, na Baixada Fluminense e para o mundo.",
  valores: [
    { titulo: "Fidelidade às Escrituras", texto: "Pregamos e ensinamos a Bíblia como Palavra de Deus." },
    { titulo: "Adoração reverente", texto: "Cultos centrados na Palavra, na oração e nos sacramentos." },
    { titulo: "Comunidade fraterna", texto: "Um lugar onde cada pessoa é conhecida e cuidada." },
    { titulo: "Serviço ao próximo", texto: "Diaconia ativa em favor do bairro e da cidade." },
  ],
};
