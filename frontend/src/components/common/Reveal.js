import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 32, className = "", once = true }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once, amount: 0.15 }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, dark = false }) => (
  <span
    className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${
      dark ? "text-brand-cyan" : "text-brand-emerald"
    }`}
  >
    <span className={`h-px w-8 ${dark ? "bg-brand-cyan" : "bg-brand-emerald"}`} />
    {children}
  </span>
);

export const SectionHead = ({ eyebrow, title, sub, dark = false, center = false, className = "" }) => (
  <Reveal className={`${center ? "text-center" : ""} ${className}`}>
    <div className={center ? "flex flex-col items-center" : ""}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight ${
          dark ? "text-white" : "text-slate-900"
        } max-w-3xl`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {sub}
        </p>
      )}
    </div>
  </Reveal>
);
