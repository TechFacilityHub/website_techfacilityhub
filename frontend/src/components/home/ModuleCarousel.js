import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight, Clock3 } from "lucide-react";
import { MODULES, MODULES_AVAILABLE_COUNT, MODULES_PLANNED_COUNT } from "../../data/content";
import { SHOW_DEMO } from "../../constants/features";

const AUTOPLAY_MS = 4500;

export default function ModuleCarousel() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const hoverRef = useRef(false);

  const cardStep = () => {
    const t = trackRef.current;
    if (!t || t.children.length < 2) return t ? t.clientWidth : 0;
    return t.children[1].offsetLeft - t.children[0].offsetLeft;
  };

  const goTo = (i) => {
    const t = trackRef.current;
    if (!t) return;
    const max = MODULES.length - 1;
    const idx = ((i % (max + 1)) + max + 1) % (max + 1);
    t.scrollTo({ left: idx * cardStep(), behavior: "smooth" });
    setActive(idx);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (!hoverRef.current) goTo(active + 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  });

  const onScroll = () => {
    const t = trackRef.current;
    if (!t) return;
    setActive(Math.min(MODULES.length - 1, Math.round(t.scrollLeft / cardStep())));
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => (hoverRef.current = true)}
      onMouseLeave={() => (hoverRef.current = false)}
      data-testid="module-carousel"
    >
      <div className="flex items-center justify-between mb-8 gap-4">
        <p className="text-sm font-semibold text-slate-500">
          <span className="text-brand-blue font-bold">{MODULES_AVAILABLE_COUNT} modules available today</span>
          {MODULES_PLANNED_COUNT > 0 && ` · ${MODULES_PLANNED_COUNT} planned on the roadmap`}
        </p>
        <div className="flex gap-2.5">
          <button
            onClick={() => goTo(active - 1)}
            data-testid="module-carousel-prev"
            aria-label="Previous modules"
            className="grid place-items-center w-11 h-11 rounded-full ring-1 ring-slate-300 bg-white text-slate-700 hover:bg-brand-navy hover:text-white hover:ring-brand-navy transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => goTo(active + 1)}
            data-testid="module-carousel-next"
            aria-label="Next modules"
            className="grid place-items-center w-11 h-11 rounded-full ring-1 ring-slate-300 bg-white text-slate-700 hover:bg-brand-navy hover:text-white hover:ring-brand-navy transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 [scroll-padding-left:0]"
      >
        {MODULES.map((m) => (
          <article
            key={m.num}
            data-testid={`module-card-${m.slug || `planned-${m.num}`}`}
            data-module-status={m.status}
            className={`group snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[calc((100%-2.5rem)/3)] rounded-3xl overflow-hidden ring-1 ring-slate-200 bg-white shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300 ${
              m.status === "planned" ? "opacity-95" : ""
            }`}
          >
            <div className="relative h-44 overflow-hidden">
              {m.image ? (
                <>
                  <img
                    src={m.image}
                    alt={m.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
                </>
              ) : (
                <div className="w-full h-full bg-brand-navy bg-grid-dark relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy to-transparent" />
                </div>
              )}
              <span className="absolute top-4 left-4 grid place-items-center w-10 h-10 rounded-xl glass font-display font-extrabold text-sm text-brand-blue">
                {String(m.num).padStart(2, "0")}
              </span>
              <span
                className={`absolute top-4 right-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  m.status === "available" ? "bg-emerald-500/90 text-white" : "bg-white/90 text-slate-700"
                }`}
              >
                {m.status === "available" ? (
                  "Available"
                ) : (
                  <>
                    <Clock3 className="w-3 h-3" /> Coming Soon
                  </>
                )}
              </span>
              <h3 className="absolute bottom-4 left-4 right-4 font-display font-bold text-white text-lg leading-snug">
                {m.name}
              </h3>
            </div>

            <div className="p-6">
              <p className="text-sm text-slate-600 leading-relaxed min-h-[60px]">{m.desc}</p>
              {m.status === "available" ? (
                <>
                  <ul className="mt-4 space-y-2">
                    {m.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[13px] font-semibold text-slate-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-gradient shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/modules/${m.slug}`}
                    data-testid={`module-view-details-${m.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-emerald transition-colors"
                  >
                    View Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </>
              ) : (
                <p className="mt-4 text-[13px] font-semibold text-slate-400">
                  This module is on the TF-HUB product roadmap and is not yet available.
                  {SHOW_DEMO && ` Book a demo to see our current ${MODULES_AVAILABLE_COUNT} modules.`}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-center gap-1.5 flex-wrap" data-testid="module-carousel-dots">
        {MODULES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to module ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? "w-7 bg-brand-gradient" : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
