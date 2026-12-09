import Hero from "../components/home/Hero";
import Marquee from "../components/home/Marquee";
import ModuleCarousel from "../components/home/ModuleCarousel";
import HowItWorks from "../components/home/HowItWorks";
import MobileAppSection from "../components/home/MobileAppSection";
import { Reveal, SectionHead } from "../components/common/Reveal";
import DemoForm from "../components/common/DemoForm";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BENEFITS, TECH_ITEMS, INDUSTRIES, MODULES, MODULES_AVAILABLE_COUNT, MODULES_PLANNED_COUNT } from "../data/content";
import { SHOW_DEMO } from "../constants/features";

function IndustriesGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {INDUSTRIES.map((ind, i) => (
        <Reveal key={ind.slug} delay={(i % 3) * 0.08} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
          <Link
            to={`/industries/${ind.slug}`}
            data-testid={`home-industry-card-${ind.slug}`}
            className="group relative block h-72 rounded-3xl overflow-hidden ring-1 ring-slate-200"
          >
            <img src={ind.image} alt={ind.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-display font-bold text-white text-xl">{ind.name}</h3>
              <p className="mt-1 text-sm text-slate-300 line-clamp-2">{ind.tagline}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand-cyan uppercase tracking-wider">
                Explore solution <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />

      {/* Modules carousel */}
      <section className="py-20 lg:py-28 bg-slate-50" data-testid="home-modules-section">
        <div className="container-x">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHead
              eyebrow="Platform Modules"
              title={`${MODULES.length} Modules. One Complete Facility Operating System.`}
              sub={
                MODULES_PLANNED_COUNT > 0
                  ? `${MODULES_AVAILABLE_COUNT} production-ready modules cover every facility function — with ${MODULES_PLANNED_COUNT} more on the roadmap.`
                  : `${MODULES_AVAILABLE_COUNT} production-ready modules cover every facility function.`
              }
            />
            <Reveal delay={0.1}>
              <Link to="/modules" data-testid="home-modules-view-all" className="shrink-0 inline-flex items-center gap-2 rounded-full ring-1 ring-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:ring-brand-cyan hover:text-brand-blue transition-all">
                View All Modules <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
          <ModuleCarousel />
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 lg:py-28" data-testid="home-how-it-works">
        <div className="container-x">
          <SectionHead
            eyebrow="How TF-HUB Works"
            title="From Registration to Results in Six Steps"
            sub="Get your entire facility operation running on TF-HUB with a simple, guided onboarding flow."
            className="mb-16"
            center
          />
          <HowItWorks />
        </div>
      </section>

      {/* Benefits bento */}
      <section className="py-20 lg:py-28 bg-slate-50" data-testid="home-benefits">
        <div className="container-x">
          <SectionHead
            eyebrow="Key Benefits"
            title="What Changes When Your Facility Goes Digital"
            sub="Ten operational outcomes facility teams experience when they move from paper and spreadsheets to TF-HUB."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.08} className={i === 0 ? "sm:col-span-2" : ""}>
                <div
                  className={`h-full rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                    i === 0
                      ? "bg-brand-navy bg-grid-dark text-white"
                      : "bg-white ring-1 ring-slate-200 hover:shadow-xl hover:shadow-blue-500/10"
                  }`}
                  data-testid={`home-benefit-${i + 1}`}
                >
                  <span className={`font-display font-extrabold text-sm ${i === 0 ? "text-brand-cyan" : "text-gradient"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={`mt-3 font-display font-bold text-lg ${i === 0 ? "text-white" : "text-slate-900"}`}>{b.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-slate-300" : "text-slate-600"}`}>{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 lg:py-28" data-testid="home-industries">
        <div className="container-x">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHead
              eyebrow="Built for Your Industry"
              title="Purpose-Built for Every Kind of Facility"
              sub="Hospitals, hotels, factories, offices, campuses, malls and FM companies — TF-HUB adapts to how your industry actually works."
            />
            <Reveal delay={0.1}>
              <Link to="/industries" data-testid="home-industries-view-all" className="shrink-0 inline-flex items-center gap-2 rounded-full ring-1 ring-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:ring-brand-cyan hover:text-brand-blue transition-all">
                All Industries <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
          <IndustriesGrid />
        </div>
      </section>

      {/* Mobile app */}
      <section className="py-20 lg:py-28 bg-slate-50" data-testid="home-mobile-app-section">
        <div className="container-x">
          <MobileAppSection />
        </div>
      </section>

      {/* Technology */}
      <section className="py-20 lg:py-28" data-testid="home-technology">
        <div className="container-x">
          <SectionHead
            eyebrow="Technology & Integrations"
            title="Modern Technology, Ready for What's Next"
            sub="Available today — and a clearly marked roadmap for IoT and AI as they roll out."
            className="mb-14"
            center
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECH_ITEMS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.06}>
                <div
                  className={`h-full rounded-2xl p-6 ring-1 transition-all duration-300 hover:-translate-y-1 ${
                    t.status === "available"
                      ? "bg-white ring-slate-200 hover:shadow-lg"
                      : "bg-slate-50 ring-slate-200 ring-dashed"
                  }`}
                  data-testid={`home-tech-${t.name.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display font-bold text-slate-900">{t.name}</h3>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                      t.status === "available" ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
                    }`}>
                      {t.status === "available" ? "Available" : "Planned"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Demo form */}
      {SHOW_DEMO && (
      <section className="relative py-20 lg:py-28 overflow-hidden" data-testid="home-demo-section">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-softblue via-white to-brand-softgreen" />
        <div className="container-x relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Book a Free Demo"
              title="Experience Smarter Facility Management with TF-HUB."
              sub="See the platform live with your own facility context — assets, workflows, housekeeping, compliance and reports. No obligation, no cost."
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-3.5">
                {[`Guided walkthrough of all ${MODULES_AVAILABLE_COUNT} modules`, "Mobile app demonstration for field teams", "Industry-specific use cases", "Clear implementation roadmap"].map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-gradient shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <DemoForm />
          </div>
        </div>
      </section>
      )}
    </main>
  );
}
