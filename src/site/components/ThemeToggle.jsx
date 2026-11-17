import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";

const getInitial = () =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export const ThemeToggle = () => {
  const [theme, setTheme] = useState(null);

  useEffect(() => setTheme(getInitial()), []);

  useEffect(() => {
    if (!theme) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("ipcvt-theme", theme);
    } catch (e) {}
  }, [theme]);

  return (
    <button
      type="button"
      data-testid="theme-toggle-button"
      aria-label={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
      title={theme === "dark" ? "Modo claro" : "Modo escuro"}
      onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-current transition-colors duration-300 hover:border-gold hover:text-gold"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -60, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 60, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="flex"
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};
