import { Link } from "react-router-dom";
import { ArrowRight, Eye, Target, Lightbulb, Building2 } from "lucide-react";
import { Reveal, SectionHead, Eyebrow } from "../components/common/Reveal";
import { SITE, IMAGES, MODULES_AVAILABLE_COUNT } from "../data/content";
import { SHOW_DEMO } from "../constants/features";

export default function About() {
  return (
    <main data-testid="about-page">
      <section className="relative pt-32 lg:pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="container-x relative">
          <Eyebrow>About Us</Eyebrow>
          <h1 className="mt-4 font-display font-extrabold tracking-tight text-slate-900 text-4xl sm:text-5xl leading-[1.08] max-w-3xl">
            We're Building the Digital Backbone of Facility Management.
          </h1>
        </div>
      </section>

      <section className="pb-20" data-testid="about-intro">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="text-lg text-slate-700 leading-relaxed">
              <strong className="text-slate-900">{SITE.legalName}</strong> is a digital facility management
              software company. Under the brand <strong className="text-slate-900">TF-HUB</strong>, we build one
              integrated platform that brings asset tracking, maintenance workflows, housekeeping, utilities, vendors,
              compliance, finance and workforce management together — replacing paper registers, spreadsheets and
              scattered tools.
            </p>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              We work with hospitals, hotels and resorts, corporate buildings, manufacturing industries, educational
              institutions, shopping malls and facility management companies — helping their teams coordinate better,
              respond faster and document everything digitally.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="rounded-3xl overflow-hidden ring-1 ring-slate-200 shadow-2xl shadow-blue-500/10">
              <img src={IMAGES.techChecklist} alt="TF-HUB facility operations" className="w-full h-80 object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-slate-50" data-testid="about-vision-mission">
        <div className="container-x grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Eye, title: "Our Vision", text: "To become a leading digital facility management technology platform.", tint: "from-blue-500 to-cyan-500" },
            { icon: Target, title: "Our Mission", text: "To simplify facility operations through smart software, automation and connected digital solutions.", tint: "from-cyan-500 to-emerald-500" },
            { icon: Lightbulb, title: "Innovation Focus", text: `Continuous product innovation across all ${MODULES_AVAILABLE_COUNT} modules — with new capabilities on our roadmap.`, tint: "from-emerald-500 to-green-500" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-white ring-1 ring-slate-200 p-8 hover:shadow-xl transition-shadow" data-testid={`about-card-${i + 1}`}>
                <span className={`grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br ${c.tint}`}>
                  <c.icon className="w-5 h-5 text-white" />
                </span>
                <h3 className="mt-5 font-display font-bold text-xl text-slate-900">{c.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {SHOW_DEMO && (
      <section className="py-20 lg:py-28" data-testid="about-cta">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl bg-brand-navy bg-grid-dark p-10 lg:p-16 text-center relative overflow-hidden">
              <Building2 className="mx-auto w-10 h-10 text-brand-cyan" />
              <h2 className="mt-5 font-display font-extrabold text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight max-w-3xl mx-auto">
                Let's Digitize Your Facility Operations Together
              </h2>
              <Link
                to="/book-demo"
                data-testid="about-cta-btn"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 hover:scale-[1.03] transition-all"
              >
                Book a Free Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      )}
    </main>
  );
}
