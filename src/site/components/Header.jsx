import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "@/site/router";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, CalendarClock, Footprints, HandHelping, HeartHandshake, Home, Menu, Play, Search, Users, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SearchOverlay } from "./SearchOverlay";
import { site } from "@/site/data/site";

const links = [
  { to: "/", label: "Tela Inicial", end: true, icone: Home },
  { to: "/programacoes", label: "Programações", icone: CalendarClock },
  { to: "/ministerios", label: "Ministérios", icone: HandHelping },
  { to: "/sociedades", label: "Sociedades Internas", icone: Users },
  { to: "/acoes-sociais", label: "Ações Sociais", icone: HeartHandshake },
  { to: "/quero-visitar", label: "Quero Visitar", icone: Footprints },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const solid = scrolled || menuOpen;
  const tone = solid ? "text-ink" : "text-clara drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]";

  return (
    <>
      <header
        data-testid="site-header"
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "border-b border-line bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-14 items-center justify-between gap-4 sm:h-20 max-md:h-12">
          <Link to="/" data-testid="logo-link" aria-label="Ir para a página inicial" className={tone}>
            <Logo comNome={false} />
          </Link>

          <nav className="hidden items-center gap-4 xl:gap-5 xl:flex" aria-label="Navegação principal">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                data-testid={`nav-link-${l.to.replace("/", "") || "inicio"}`}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 whitespace-nowrap font-sans text-[12px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? "text-gold" : `${tone} hover:text-gold`
                  }`
                }
              >
                <l.icone size={14} strokeWidth={1.7} aria-hidden="true" />
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className={`flex items-center gap-2 sm:gap-3 ${tone}`}>
            <button
              type="button"
              data-testid="search-trigger-button"
              aria-label="Buscar no portal"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-current transition-colors duration-300 hover:border-gold hover:text-gold sm:h-10 sm:w-auto sm:gap-2 sm:px-4"
            >
              <Search size={15} aria-hidden="true" />
              <span className="hidden font-mono text-[10px] tracking-widest md:inline">CTRL + K</span>
            </button>
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <Link
              to="/quero-visitar"
              data-testid="header-cta-visite"
              className="hidden xl:inline-flex btn-primary !px-5 !py-2.5 text-[13px]"
            >
              Planeje sua visita
            </Link>
            <button
              type="button"
              data-testid="mobile-menu-toggle"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-current transition-colors hover:border-gold hover:text-gold sm:h-10 sm:w-10 xl:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Faixa de navegação rápida rolável — apenas mobile/tablet (abaixo de xl) */}
        <nav
          aria-label="Navegação rápida"
          data-testid="mobile-quick-nav"
          className="scrollbar-hide overflow-x-auto whitespace-nowrap border-t border-current/10 px-4 py-2 md:px-0 md:py-0 xl:hidden"
        >
          <div className="container-x flex w-max items-center gap-2 py-2 md:gap-1 md:py-1.5">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                data-testid={`quick-nav-link-${l.to.replace("/", "") || "inicio"}`}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-[12px] max-md:px-2.5 max-md:py-1 max-md:text-[11px] font-medium transition-colors duration-300 ${
                    isActive ? "bg-gold/15 text-gold" : `${tone} hover:text-gold`
                  }`
                }
              >
                <l.icone size={13} strokeWidth={1.7} aria-hidden="true" />
                {l.label}
              </NavLink>
            ))}
            <NavLink
              to="/quem-somos"
              data-testid="quick-nav-link-quem-somos"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-[12px] font-medium transition-colors duration-300 md:hidden ${
                  isActive ? "bg-gold/15 text-gold" : `${tone} hover:text-gold`
                }`
              }
            >
              <BookOpen size={13} strokeWidth={1.7} aria-hidden="true" /> Quem Somos
            </NavLink>
            <NavLink
              to="/programacoes"
              hash="eventos"
              data-testid="quick-nav-link-agenda-eventos"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-[12px] font-medium transition-colors duration-300 md:hidden max-md:px-2.5 max-md:py-1 max-md:text-[11px] ${
                  isActive ? "bg-gold/15 text-gold" : `${tone} hover:text-gold`
                }`
              }
            >
              <CalendarClock size={13} strokeWidth={1.7} aria-hidden="true" /> Agenda/Eventos
            </NavLink>
            <NavLink
              to="/nossa-fe"
              data-testid="quick-nav-link-nossa-fe"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-[12px] font-medium transition-colors duration-300 md:hidden max-md:px-2.5 max-md:py-1 max-md:text-[11px] ${
                  isActive ? "bg-gold/15 text-gold" : `${tone} hover:text-gold`
                }`
              }
            >
              <BookOpen size={13} strokeWidth={1.7} aria-hidden="true" /> Nossa Fé
            </NavLink>
            <NavLink
              to="/"
              hash="videos"
              data-testid="quick-nav-link-midia"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-[12px] font-medium transition-colors duration-300 md:hidden max-md:px-2.5 max-md:py-1 max-md:text-[11px] ${
                  isActive ? "bg-gold/15 text-gold" : `${tone} hover:text-gold`
                }`
              }
            >
              <Play size={13} strokeWidth={1.7} aria-hidden="true" /> Mídia
            </NavLink>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Menu móvel">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={l.to}
                    end={l.end}
                    data-testid={`mobile-nav-link-${l.to.replace("/", "") || "inicio"}`}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 border-b border-linesoft py-3 font-display text-2xl ${
                        isActive ? "text-gold" : "text-ink"
                      }`
                    }
                  >
                    <span className="font-mono text-[11px] text-gold">0{i + 1}</span>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-display text-lg italic text-inkmute"
            >
              {site.lema} — {site.localidade}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
