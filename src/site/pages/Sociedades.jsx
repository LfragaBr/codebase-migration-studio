import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { Link } from "@tanstack/react-router";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { useAgenda } from "@/site/hooks/useAgenda";
import { ContentModal } from "@/site/components/ContentModal";
import { SocietyInviteVideo } from "@/site/components/SocietyInviteVideo";
import { SocietyEmblem } from "@/site/components/SocietyEmblem";
import { MinistryPhotoCarousel } from "@/site/components/MinistryPhotoCarousel";
import { imagens } from "@/site/data/site";
import { sociedades } from "@/site/data/ministerios";
import { fotosSociedades } from "@/site/data/fotos-sociedades";

const TERMOS_SOCIEDADES = {
  ucp: ["ucp", "uniao de criancas"],
  upa: ["upa", "uniao presbiteriana de adolescentes"],
  ump: ["ump", "mocidade"],
  saf: ["saf", "sociedade auxiliadora feminina"],
  uph: ["uph", "uniao presbiteriana de homens"],
};

const normalizar = (valor) =>
  String(valor || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const pertenceASociedade = (evento, slug) => {
  const termos = TERMOS_SOCIEDADES[slug] || [];
  const texto = normalizar([
    evento.titulo,
    evento.descricao,
    evento.categoria,
    evento.organizacao,
  ].filter(Boolean).join(" "));

  return termos.some((termo) =>
    ["ucp", "upa", "ump", "saf", "uph"].includes(termo)
      ? new RegExp(`(^|[^a-z0-9])${termo}([^a-z0-9]|$)`).test(texto)
      : texto.includes(termo)
  );
};

const Card = ({ item, onOpen, i }) => {
  const fotos = fotosSociedades[item.slug] || [];

  return (
    <Reveal delay={(i % 3) * 0.08}>
      <article
        data-testid={`sociedade-card-${item.slug}`}
        className="flex h-full min-w-0 flex-col border border-line bg-elevated p-5 transition-colors duration-300 hover:border-gold/50 max-md:p-3 sm:p-7"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-gold/40 p-1 sm:h-20 sm:w-20">
            <SocietyEmblem slug={item.slug} name={item.tituloCompleto} />
          </span>
          <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-inkmid">
            Sociedade Interna
          </span>
        </div>

        <h2 className="mt-4 font-display text-xl font-semibold text-ink sm:mt-5 sm:text-2xl max-md:mt-2 max-md:text-base">
          {item.nome}
        </h2>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-inkmute">
          {item.tituloCompleto}
        </p>
        {item.faixaEtaria && (
          <p className="mt-2 inline-block self-start border border-gold/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gold">
            {item.faixaEtaria}
          </p>
        )}

        <div className="mt-4 w-full max-w-md">
          <SocietyInviteVideo nome={item.nome} />
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-inkmid max-md:text-xs">
          {item.descricaoCurta}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {fotos.slice(0, 4).map((foto, index) => (
            <button
              key={`${foto.url}-${index}`}
              type="button"
              onClick={() => onOpen(item)}
              aria-label={`Abrir fotos de ${item.nome}, imagem ${index + 1}`}
              className="group aspect-[4/3] min-w-0 overflow-hidden rounded-lg border border-line bg-noite focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <img
                src={foto.url}
                alt={foto.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="inline-flex items-center gap-2 border border-gold/50 bg-noite/70 px-4 py-2 font-mono text-xs uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-noite focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Ver mais
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </article>
    </Reveal>
  );
};

export default function Sociedades() {
  usePageTitle(
    "Sociedades Internas — IP Central de Vilar dos Teles",
    "Sociedades internas da igreja: UCP (crianças), UPA (adolescentes), UMP (mocidade), SAF (mulheres) e UPH (homens)."
  );
  const [ativo, setAtivo] = useState(null);
  const agenda = useAgenda();
  const proximaProgramacao = useMemo(() => {
    if (!ativo) return null;

    return agenda.eventos
      .filter((evento) => evento.inicioMs >= agenda.agora && pertenceASociedade(evento, ativo.slug))
      .sort((a, b) => a.inicioMs - b.inicioMs)[0] ?? null;
  }, [ativo, agenda.eventos, agenda.agora]);

  return (
    <>
      <PageHero
        img={imagens.comunhao}
        eyebrow="Sociedades Internas"
        titulo={["A igreja reunida", "por faixas de vida."]}
        desc="As sociedades internas reúnem a igreja por gerações: crianças, adolescentes, jovens, mulheres e homens."
      />

      <section className="py-10 sm:py-16 lg:py-20 max-md:py-7" data-testid="sociedades-lista">
        <div className="container-x">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl sm:text-4xl">
              Sociedades Internas
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-inkmid sm:mt-3 sm:text-base">
              Conheça as sociedades, veja as imagens e descubra como participar.
            </p>
            <span className="mt-4 block h-px w-16 bg-gold sm:mt-5" aria-hidden="true" />
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 max-md:mt-5 max-md:grid-cols-1 max-md:gap-4">
            {sociedades.map((item, i) => (
              <Card key={item.slug} item={item} onOpen={setAtivo} i={i} />
            ))}
          </div>
        </div>
      </section>

      <ContentModal
        open={!!ativo}
        onClose={() => setAtivo(null)}
        titulo={ativo?.nome || ""}
        eyebrow={
          ativo
            ? `SOCIEDADE INTERNA • ${ativo.tituloCompleto} • ${ativo.faixaEtaria}`
            : ""
        }
        testid="sociedade-modal"
      >
        {ativo && (
          <div>
            <p className="mb-2 font-mono text-sm uppercase tracking-[0.2em] text-gold">
              {ativo.nome}
            </p>
            <p className="font-sans text-base leading-relaxed text-inkmid max-md:text-sm">
              {ativo.descricaoCompleta}
            </p>

            <MinistryPhotoCarousel
              key={ativo.slug}
              fotos={fotosSociedades[ativo.slug] || []}
              nome={ativo.tituloCompleto}
              testid={`sociedade-${ativo.slug}`}
            />

            <div className="mt-7 border-l-2 border-gold bg-surface p-5" data-testid={`sociedade-proxima-programacao-${ativo.slug}`}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Próxima programação
              </p>
              {proximaProgramacao ? (
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-inkmid">
                  <span className="font-semibold text-ink">
                    {dayjs(proximaProgramacao.inicioMs).locale("pt-br").format("DD MMM").replace(/\b[a-z]/, (letra) => letra.toUpperCase())}
                    {!proximaProgramacao.diaTodo && proximaProgramacao.hora !== "Dia todo" ? ` · ${proximaProgramacao.hora}` : ""}
                  </span>
                  {" • "}{proximaProgramacao.titulo}
                </p>
              ) : (
                <p className="mt-1.5 font-sans text-sm text-inkmid">
                  {agenda.status === "carregando"
                    ? "Carregando a agenda oficial…"
                    : agenda.status === "erro"
                      ? "Não foi possível consultar a agenda no momento."
                      : "Nenhuma programação agendada no momento."}
                </p>
              )}
            </div>
            {proximaProgramacao && (
              <div className="mt-4 flex justify-end">
                <Link
                  to="/programacoes"
                  className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-inkmute transition-colors hover:text-gold"
                >
                  Ver agenda completa <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        )}
      </ContentModal>
    </>
  );
}
