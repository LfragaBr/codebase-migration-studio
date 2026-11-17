import { motion, useReducedMotion } from "framer-motion";

// Revelação editorial linha a linha (máscara) — momento de assinatura
// da home e dos títulos principais.
export const MaskedLines = ({
  lines,
  as: Tag = "h1",
  className = "",
  lineClass = "",
  delay = 0,
  animateOnMount = true,
}) => {
  const reduce = useReducedMotion();
  const motionProps = reduce
    ? {}
    : animateOnMount
      ? { initial: { y: "112%" }, animate: { y: 0 } }
      : { initial: { y: "112%" }, whileInView: { y: 0 }, viewport: { once: true, amount: 0.6 } };

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block will-change-transform ${lineClass}`}
            transition={{ duration: 0.95, delay: delay + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
            {...motionProps}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};
