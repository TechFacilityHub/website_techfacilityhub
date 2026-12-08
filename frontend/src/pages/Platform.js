import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal, SectionHead, Eyebrow } from "../components/common/Reveal";
import DashboardMockup from "../components/common/DashboardMockup";
import { PLATFORM_CAPABILITIES } from "../data/content";
import { SHOW_DEMO } from "../constants/features";
import { Zap } from "lucide-react";

const ICONS = {
  "layout-dashboard": Zap,
};

function HubDiagram() {
  const radius = 38;
  return (
    <div className="relative mx-auto max-w-2xl aspect-square" data-testid="platform-hub-diagram">
      <div className="absolute inset-0 grid place-items-center">
        <span className="absolute w-[85%] h-[85%] rounded-full border border-brand-cyan/30 animate-pulse-ring" />
        <span className="absolute w-[85%] h-[85%] rounded-full border border-brand-cyan/20" />
        <span className="absolute w-[60%] h-[60%] rounded-full border border-brand-emerald/20" />
      </div>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        {PLATFORM_CAPABILITIES.map((_, i) => {
          const angle = (i / PLATFORM_CAPABILITIES.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);
          return <line key={i} x1="50" y1="50" x2={x} y2={y} stroke="url(#hubgrad)" strokeWidth="0.4" strokeDasharray="2 1.4" />;
        })}
        <defs>
          <linearGradient id="hubgrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563EB" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-brand-gradient shadow-2xl shadow-blue-500/30 grid place-items-center text-center p-4 rotate-0" data-testid="platform-hub-center">
          <span className="font-display font-extrabold text-white text-sm sm:text-lg leading-tight">TF-HUB<br />Command<br />Centre</span>
        </div>
      </div>
      {PLATFORM_CAPABILITIES.map((c, i) => {
        const angle = (i / PLATFORM_CAPABILITIES.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        return (
          <div
            key={c.name}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white ring-1 ring-slate-200 shadow-md px-2.5 py-1.5 text-[10px] sm:text-[11px] font-bold text-slate-700 whitespace-nowrap"
            style={{ left: `${x}%`, top: `${y}%` }}
            data-testid={`platform-hub-node-${i}`}
          >
            {c.name}
          </div>
        );
      })}
    </div>
  );
}

export default function Platform() {
  return (
    <main className="pt-28 lg:pt-36">
      <section className="container-x" data-testid="platform-hero">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <Eyebrow>The TF-HUB Platform</Eyebrow>
            <h1 className="mt-4 font-display font-extrabold tracking-tight text-slate-900 text-4xl sm:text-5xl leading-[1.08]">
              Every Department. Every Building. <span className="text-gradient">One Centralized Platform.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              TF-HUB works as the digital backbone of your facility operations. Maintenance, housekeeping, utilities,
              vendors, compliance, finance and workforce — every function connects to a single centralized dashboard,
              so nothing is managed in silos again.
            </p>
          </div>
          <Reveal delay={0.15}>
            <DashboardMockup />
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28" data-testid="platform-diagram-section">
        <div className="container-x">
          <SectionHead
            eyebrow="One Connected System"
            title="Multiple Departments, Connected to One Dashboard"
            sub="Every capability feeds the same live command centre — and every stakeholder sees exactly what they need."
            className="mb-16"
            center
          />
          <Reveal>
            <HubDiagram />
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-slate-50" data-testid="platform-capabilities">
        <div className="container-x">
          <SectionHead
            eyebrow="Platform Capabilities"
            title="How TF-HUB Works, Function by Function"
            sub="Eleven connected capabilities cover the complete facility operations lifecycle."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_CAPABILITIES.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 0.07}>
                <div className="h-full rounded-2xl bg-white ring-1 ring-slate-200 p-7 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300" data-testid={`platform-capability-${i + 1}`}>
                  <div className="w-11 h-11 rounded-xl bg-brand-gradient grid place-items-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="mt-4 font-display font-bold text-lg text-slate-900">{c.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {SHOW_DEMO && (
      <section className="py-20 lg:py-28" data-testid="platform-cta">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl bg-brand-navy bg-grid-dark p-10 lg:p-16 text-center relative overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[480px] rounded-full bg-brand-blue/20 blur-[100px]" />
              <div className="relative">
                <h2 className="font-display font-extrabold text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight max-w-3xl mx-auto">
                  See the Platform Working With Your Own Facility Data
                </h2>
                <p className="mt-4 text-slate-300 max-w-xl mx-auto">
                  Book a free demo and we'll walk you through TF-HUB configured for your industry.
                </p>
                <Link
                  to="/book-demo"
                  data-testid="platform-cta-btn"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/25 hover:scale-[1.03] transition-all"
                >
                  Book a Free Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      )}
    </main>
  );
}
