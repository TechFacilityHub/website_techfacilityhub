import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import { Reveal, Eyebrow } from "../components/common/Reveal";
import { INDUSTRIES } from "../data/content";
import { SHOW_DEMO } from "../constants/features";

export default function IndustryDetail() {
  const { slug } = useParams();
  const ind = INDUSTRIES.find((i) => i.slug === slug);

  if (!ind) {
    return (
      <main className="pt-40 pb-24 container-x text-center">
        <h1 className="font-display font-extrabold text-3xl text-slate-900">Industry not found</h1>
        <Link to="/industries" className="mt-6 inline-block text-brand-blue font-bold">← Back to Industries</Link>
      </main>
    );
  }

  return (
    <main data-testid="industry-detail-page">
      <section className="relative min-h-[420px] flex items-end overflow-hidden">
        <img src={ind.image} alt={ind.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-brand-navy/30" />
        <div className="container-x relative pb-14 pt-40">
          <Link to="/industries" data-testid="industry-back-link" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white uppercase tracking-widest">
            <ArrowLeft className="w-3.5 h-3.5" /> All Industries
          </Link>
          <h1 className="mt-4 font-display font-extrabold tracking-tight text-white text-3xl sm:text-5xl max-w-3xl leading-tight">
            {ind.name}
          </h1>
          <p className="mt-3 text-lg text-brand-cyan font-semibold">{ind.tagline}</p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
              <p className="mt-4 text-lg text-slate-700 leading-relaxed">{ind.intro}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h2 className="font-display font-bold text-2xl text-slate-900">Industry Challenges</h2>
              <ul className="mt-5 space-y-3.5">
                {ind.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-slate-700 font-medium" data-testid="industry-challenge-item">
                    <AlertCircle className="w-4.5 h-4.5 w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15} className="mt-12">
              <h2 className="font-display font-bold text-2xl text-slate-900">TF-HUB Solutions</h2>
              <ul className="mt-5 space-y-3.5">
                {ind.solutions.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-slate-700 font-medium" data-testid="industry-solution-item">
                    <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="mt-12">
              <h2 className="font-display font-bold text-2xl text-slate-900">Benefits for Your Facility</h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ind.benefits.map((b) => (
                  <div key={b} className="rounded-2xl bg-slate-50 ring-1 ring-slate-200 p-5 text-sm font-semibold text-slate-800" data-testid="industry-benefit-item">
                    {b}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="sticky top-28 rounded-3xl bg-brand-navy bg-grid-dark p-8 text-white" data-testid="industry-modules-panel">
                <h3 className="font-display font-bold text-xl">Relevant TF-HUB Modules</h3>
                <ul className="mt-6 space-y-3">
                  {ind.moduleNames.map((m, i) => (
                    <li key={m} className="flex items-center gap-3 rounded-xl bg-white/5 ring-1 ring-white/10 px-4 py-3.5">
                      <span className="font-display font-extrabold text-brand-cyan text-sm">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-sm font-semibold">{m}</span>
                    </li>
                  ))}
                </ul>
                {SHOW_DEMO && (
                  <>
                    <Link
                      to="/book-demo"
                      data-testid="industry-book-demo-btn"
                      className="group mt-8 flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-4 text-sm font-bold text-white shadow-lg hover:scale-[1.02] transition-all"
                    >
                      Book a Free Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <p className="mt-4 text-center text-xs text-slate-400">See TF-HUB configured for {ind.name}.</p>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
