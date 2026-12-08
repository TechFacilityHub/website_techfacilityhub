import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal, Eyebrow } from "../components/common/Reveal";
import { MODULES } from "../data/content";
import { SHOW_DEMO } from "../constants/features";

export default function ModuleDetail() {
  const { slug } = useParams();
  const mod = MODULES.find((m) => m.slug === slug && m.status === "available");

  if (!mod) {
    return (
      <main className="pt-40 pb-24 container-x text-center">
        <h1 className="font-display font-extrabold text-3xl text-slate-900">Module not found</h1>
        <Link to="/modules" className="mt-6 inline-block text-brand-blue font-bold">← Back to All Modules</Link>
      </main>
    );
  }

  return (
    <main data-testid="module-detail-page">
      <section className="relative overflow-hidden pt-28 lg:pt-36 pb-16">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute -top-24 -right-32 w-[480px] h-[480px] rounded-full bg-emerald-200/30 blur-[110px]" />
        <div className="container-x relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Link to="/modules" data-testid="module-back-link" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-blue uppercase tracking-widest">
              <ArrowLeft className="w-3.5 h-3.5" /> All Modules
            </Link>
            <div className="mt-6 flex items-center gap-4">
              <span className="grid place-items-center w-14 h-14 rounded-2xl bg-brand-gradient font-display font-extrabold text-white text-xl shadow-lg shadow-blue-500/25">
                {String(mod.num).padStart(2, "0")}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">Available</span>
            </div>
            <h1 className="mt-5 font-display font-extrabold tracking-tight text-slate-900 text-3xl sm:text-5xl leading-tight">
              {mod.name}
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">{mod.desc}</p>
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-3xl overflow-hidden ring-1 ring-slate-200 shadow-2xl shadow-blue-500/10">
              <img src={mod.image} alt={mod.name} className="w-full h-72 sm:h-80 object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
              <p className="mt-4 text-lg text-slate-700 leading-relaxed">{mod.overview}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <h2 className="font-display font-bold text-2xl text-slate-900">Key Capabilities</h2>
              <ul className="mt-5 space-y-3.5">
                {mod.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-slate-700 font-medium" data-testid="module-capability-item">
                    <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="sticky top-28 rounded-3xl bg-white ring-1 ring-slate-200 p-8 shadow-xl shadow-blue-500/5" data-testid="module-benefits-panel">
                <h3 className="font-display font-bold text-xl text-slate-900">What You Gain</h3>
                <ul className="mt-5 space-y-3">
                  {mod.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-gradient shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
                {SHOW_DEMO && (
                  <Link
                    to="/book-demo"
                    data-testid="module-book-demo-btn"
                    className="group mt-8 flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-white shadow-lg hover:scale-[1.02] transition-all"
                  >
                    See {mod.name} in a Free Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
