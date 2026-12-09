import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, MonitorSmartphone } from "lucide-react";
import { Reveal, SectionHead } from "../common/Reveal";
import PhoneMockup from "../common/PhoneMockup";
import { APP_WORKFLOW, OTHER_APPS } from "../../data/content";

export default function MobileAppSection() {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHead
            eyebrow="TF-HUB Progressive Web App"
            title="Your Facility Operations. Now in Your Hands."
            sub="Technicians, housekeeping staff and security teams receive tasks, capture proof of work and close jobs from their phone — while managers track everything from the TF-HUB web dashboard. It installs from the browser to the home screen, so there is nothing to download from an app store."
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

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {OTHER_APPS.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.1}>
            <div className="h-full rounded-3xl ring-1 ring-slate-200 bg-white p-8 hover:shadow-xl transition-shadow" data-testid={`home-app-card-${a.screen}`}>
              <h4 className="font-display font-bold text-lg text-slate-900">{a.name}</h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{a.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {a.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[13px] font-semibold text-slate-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-gradient shrink-0" /> {p}
                  </li>
                ))}
              </ul>
              <Link to="/mobile-app" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-emerald transition-colors">
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
