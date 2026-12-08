import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import DashboardMockup from "../common/DashboardMockup";
import { SHOW_DEMO } from "../../constants/features";

const lines = [
  { text: "One Smart Platform", grad: false },
  { text: "to Manage Every", grad: false },
  { text: "Facility Operation.", grad: true },
];

const lineAnim = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { delay: 0.15 + i * 0.13, duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 });

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
      <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="absolute top-24 -right-40 w-[560px] h-[560px] rounded-full bg-emerald-200/40 blur-[120px]" />

      <div className="container-x relative grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full ring-1 ring-slate-200 bg-white/70 backdrop-blur px-4 py-2"
            data-testid="hero-badge"
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-brand-emerald animate-pulse-ring" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-brand-emerald" />
            </span>
            <span className="text-xs font-bold text-slate-600 tracking-wide">AI-Enabled Digital Facility Management</span>
          </motion.div>

          <h1 className="mt-6 font-display font-extrabold tracking-tight text-slate-900 text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.06]">
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${l.grad ? "text-gradient pr-2" : ""}`}
                  custom={i}
                  variants={lineAnim}
                  initial="hidden"
                  animate="show"
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-6 text-lg sm:text-xl font-semibold text-slate-800 max-w-xl"
          >
            Digitize, Monitor and Manage Your Entire Facility Operations Through One Integrated Platform.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.7 }}
            className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl"
          >
            TF-HUB helps hospitals, hotels, industries and commercial buildings streamline their facility operations
            through centralized digital management, asset tracking, maintenance workflows, housekeeping, compliance
            and workforce management.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-9 flex flex-col sm:flex-row gap-4"
          >
            {SHOW_DEMO && (
              <Link
                to="/book-demo"
                data-testid="hero-book-demo-btn"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 hover:shadow-emerald-500/30 hover:scale-[1.03] transition-all"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
            <Link
              to="/platform"
              data-testid="hero-explore-platform-btn"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-slate-800 ring-1 ring-slate-300 bg-white/70 backdrop-blur hover:ring-brand-cyan hover:text-brand-blue transition-all"
            >
              <PlayCircle className="w-4.5 h-4.5 w-5 h-5" />
              Explore Our Platform
            </Link>
          </motion.div>
        </div>

        <motion.div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
          className="lg:col-span-6 [perspective:1400px]"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
            <DashboardMockup />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
