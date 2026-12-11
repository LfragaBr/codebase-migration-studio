import { Link } from "@/site/router";
import { ArrowLeft } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Página não encontrada — IP Central de Vilar dos Teles");
  return (
    <section className="flex min-h-screen items-center bg-pine" data-testid="not-found-page">
      <div className="container-x text-center">
        <p className="eyebrow mb-6">Erro 404</p>
        <h1 className="font-display text-5xl font-medium text-clara sm:text-6xl max-md:text-3xl">
          Esta página não existe.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-clara/70">
          O endereço pode ter mudado ou o link está incorreto. Volte ao início e explore os caminhos
          do portal.
        </p>
        <div className="mt-10 flex justify-center max-md:mt-6">
          <Link to="/" data-testid="notfound-back-home" className="btn-primary">
            <ArrowLeft size={16} aria-hidden="true" /> Voltar ao início
          </Link>
        </div>
      </div>
    </section>
  );
}
