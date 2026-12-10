import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, MonitorSmartphone, Wrench, Sparkles, Shirt, ShieldCheck } from "lucide-react";
import { Reveal, SectionHead } from "../common/Reveal";
import PhoneMockup from "../common/PhoneMockup";
import { APP_WORKFLOW, APP_ROLES } from "../../data/content";

const ROLE_ICONS = {
  wrench: Wrench,
  sparkles: Sparkles,
  shirt: Shirt,
  "shield-check": ShieldCheck,
};

export default function MobileAppSection() {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHead
            eyebrow="TF-HUB Progressive Web App"
            title="Your Facility Operations. Now in Your Hands."
            sub="One app for every field team. Maintenance, housekeeping, laundry and security staff all use the same TF-HUB app — their role decides the work that reaches them. They capture proof and close jobs from their phone, while managers track everything from the web dashboard. It installs from the browser to the home screen, so there is nothing to download from an app store."
          />
          <Reveal delay={0.15}>
            <Link
              to="/mobile-app"
              data-testid="home-mobile-app-cta"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-3.5 text-sm font-bold text-white hover:bg-brand-blue transition-colors"
            >
              <Smartphone className="w-4 h-4" /> Explore the Mobile App
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="flex justify-center gap-6">
          <PhoneMockup screen="technician" />
          <PhoneMockup screen="housekeeping" delay={0.15} className="hidden sm:block translate-y-10" />
        </Reveal>
      </div>

      <Reveal className="mt-20">
        <div className="rounded-3xl bg-brand-navy bg-grid-dark p-8 lg:p-12 overflow-hidden relative" data-testid="home-workflow-band">
          <div className="flex items-center gap-3 mb-8">
            <MonitorSmartphone className="w-5 h-5 text-brand-cyan" />
            <h3 className="font-display font-bold text-white text-lg sm:text-xl">From Ticket to Approval — One Connected Flow</h3>
          </div>
          <div className="flex items-center gap-2 lg:gap-0 overflow-x-auto no-scrollbar lg:overflow-visible">
            {APP_WORKFLOW.map((w, i) => (
              <div key={w} className="flex items-center shrink-0 lg:flex-1">
                <div className="flex flex-col items-center text-center min-w-[110px]">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-white/10 ring-1 ring-white/20 font-display font-extrabold text-xs text-brand-cyan">
                    {i + 1}
                  </span>
                  <span className="mt-2.5 text-[11px] font-semibold text-slate-300 leading-tight max-w-[110px]">{w}</span>
                </div>
                {i < APP_WORKFLOW.length - 1 && (
                  <span className="mx-2 mb-6 h-px w-8 lg:w-auto lg:flex-1 bg-gradient-to-r from-brand-cyan/60 to-brand-emerald/60" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-16">
        <Reveal className="text-center">
          <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl">
            One App. Every Field Team.
          </h3>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            No separate app per department — everyone installs the same TF-HUB app, and their role decides what
            they see.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APP_ROLES.map((r, i) => {
            const Icon = ROLE_ICONS[r.icon] ?? Smartphone;
            return (
              <Reveal key={r.key} delay={(i % 4) * 0.08}>
                <div
                  className="h-full rounded-3xl ring-1 ring-slate-200 bg-white p-6 hover:shadow-xl transition-shadow"
                  data-testid={`home-app-role-${r.key}`}
                >
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand-softblue">
                    <Icon className="w-5 h-5 text-brand-blue" />
                  </span>
                  <h4 className="mt-4 font-display font-bold text-slate-900">{r.name}</h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{r.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-8 text-center">
          <Link
            to="/mobile-app"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-emerald transition-colors"
          >
            See what each role gets <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
