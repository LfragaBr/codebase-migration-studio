import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskedLines } from "./MaskedLines";

export const PageHero = ({ img, eyebrow, titulo, desc, altura = "min-h-[58vh]" }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);

  return (
    <section
      ref={ref}
      className={`relative flex ${altura} max-h-[560px] items-end overflow-hidden bg-pine max-md:min-h-[42vh] max-md:max-h-[360px]`}
      data-testid="page-hero"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0" aria-hidden="true">
        <img
          src={img}
          alt=""
          className="h-full w-full object-cover opacity-60"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noite via-noite/55 to-noite/40" />
      </motion.div>

      <div className="container-x relative z-10 pb-10 pt-32 sm:pb-20 sm:pt-40 max-md:pb-7 max-md:pt-24">
        {eyebrow && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="eyebrow mb-3 sm:mb-5"
          >
            {eyebrow}
          </motion.p>
        )}
        <MaskedLines
          as="h1"
          lines={Array.isArray(titulo) ? titulo : [titulo]}
          className="max-w-4xl font-display text-3xl font-medium leading-[1.08] tracking-tight text-clara sm:text-5xl lg:text-6xl max-md:text-2xl"
          delay={0.25}
        />
        {desc && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-clara/80 sm:mt-6 sm:text-lg max-md:mt-3 max-md:text-xs"
          >
            {desc}
          </motion.p>
        )}
      </div>
    </section>
  );
};
