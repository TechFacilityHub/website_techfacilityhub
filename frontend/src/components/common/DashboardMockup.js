import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MonitorSmartphone, Maximize2, X } from "lucide-react";

const SHOTS = [
  {
    src: "/dashboard-overview.png",
    label: "Overview",
    alt: "TF-HUB dashboard overview showing total tickets, assets, rooms, ops efficiency, ticket trends and asset status.",
  },
  {
    src: "/dashboard-sla.png",
    label: "SLA & Alerts",
    alt: "TF-HUB dashboard showing SLA performance, overdue tickets, maintenance due and recent activity.",
  },
];

const INTERVAL = 5200;

export default function DashboardMockup() {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const reduceMotion = useReducedMotion();

  // Auto-rotate the screens, paused while the lightbox is open.
  useEffect(() => {
    if (zoomed) return undefined;
    const id = setInterval(() => setActive((p) => (p + 1) % SHOTS.length), INTERVAL);
    return () => clearInterval(id);
  }, [zoomed]);

  // Close the lightbox on Escape and lock background scrolling while it is open.
  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setZoomed(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed]);

  const shot = SHOTS[active];

  return (
    <div className="relative w-full" data-testid="hero-dashboard-mockup">
      <div className="rounded-2xl bg-white ring-1 ring-slate-200 shadow-[0_40px_90px_-30px_rgba(11,19,43,0.35)] overflow-hidden">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-3 sm:px-4 py-3 border-b border-slate-100 bg-slate-50/70">
          <span className="flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="ml-1.5 sm:ml-2 text-[10px] sm:text-[11px] font-bold text-slate-500 tracking-wide truncate">
            TF-HUB · Facility Command Centre
          </span>
          <span className="ml-auto shrink-0 inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ticker-blink" /> LIVE
          </span>
        </div>

        {/* Screenshot viewport — native aspect ratio, so no part of the dashboard is cropped */}
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label={`Open the ${shot.label} dashboard screen full size`}
          data-testid="dashboard-zoom-btn"
          className="group relative block w-full aspect-[1914/835] bg-slate-50 cursor-zoom-in"
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width="1914"
              height="835"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-top"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeInOut" }}
            />
          </AnimatePresence>

          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-slate-900/70 backdrop-blur px-2.5 py-1 text-[10px] font-bold text-white opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3 h-3" />
            Tap to enlarge
          </span>
        </button>

        {/* Screen switcher */}
        <div className="flex items-center justify-center gap-2.5 px-4 py-2.5 border-t border-slate-100 bg-slate-50/70">
          {SHOTS.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show the ${s.label} screen`}
              aria-current={i === active}
              data-testid={`dashboard-shot-${i}`}
              className={`rounded-full transition-all ${
                i === active ? "w-6 h-1.5 bg-brand-gradient" : "w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute -bottom-5 -left-3 sm:-left-8 rounded-xl bg-white ring-1 ring-slate-200 shadow-xl px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center gap-3"
        data-testid="hero-kpi-card"
      >
        <span className="grid place-items-center w-9 h-9 rounded-full bg-emerald-50 shrink-0">
          <MonitorSmartphone className="w-5 h-5 text-brand-emerald" />
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Live Product</p>
          <p className="font-display font-extrabold text-slate-900 text-sm sm:text-base leading-tight whitespace-nowrap">
            Real TF-HUB Screens
          </p>
        </div>
      </motion.div>

      {/* Portalled to <body> so it escapes the hero's 3D transform context */}
      {zoomed &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${shot.label} dashboard screen`}
            data-testid="dashboard-lightbox"
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[120] bg-slate-950/90 backdrop-blur-sm flex flex-col"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-cyan">TF-HUB Dashboard</p>
                <p className="text-sm font-bold text-white truncate">{shot.label}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close"
                className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Pannable on small screens: the image keeps a readable minimum width */}
            <div className="flex-1 overflow-auto px-4 sm:px-6 pb-6" onClick={(e) => e.stopPropagation()}>
              <img
                src={shot.src}
                alt={shot.alt}
                className="min-w-[900px] w-full max-w-[1914px] mx-auto rounded-lg shadow-2xl"
              />
              <p className="sm:hidden mt-3 text-center text-[11px] font-semibold text-slate-400">
                Swipe sideways to view the full dashboard
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
