import {
  CheckCircle2, Smartphone, Download, WifiOff, Bell, ScanLine, RefreshCw, Link2,
  Wrench, Sparkles, Shirt, ShieldCheck,
} from "lucide-react";
import { Reveal, SectionHead, Eyebrow } from "../components/common/Reveal";
import PhoneMockup from "../components/common/PhoneMockup";
import DemoForm from "../components/common/DemoForm";
import { FIELD_APP_FEATURES, APP_WORKFLOW, APP_ROLES, PWA_FEATURES } from "../data/content";
import { SHOW_DEMO } from "../constants/features";

const PWA_ICONS = {
  download: Download,
  "wifi-off": WifiOff,
  bell: Bell,
  scan: ScanLine,
  refresh: RefreshCw,
  link: Link2,
};

const ROLE_ICONS = {
  wrench: Wrench,
  sparkles: Sparkles,
  shirt: Shirt,
  "shield-check": ShieldCheck,
};

export default function MobileApp() {
  return (
    <main data-testid="mobile-app-page">
      <section className="relative pt-32 lg:pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="container-x relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Eyebrow>TF-HUB Progressive Web App</Eyebrow>
            <h1 className="mt-4 font-display font-extrabold tracking-tight text-slate-900 text-4xl sm:text-5xl leading-[1.08]">
              Your Facility Operations. <span className="text-gradient">Now in Your Hands.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              One app for the whole floor. Maintenance, housekeeping, laundry and security staff all use the same
              TF-HUB app — their role decides the work that reaches them. They receive tasks, capture proof and close
              jobs from their phone, while managers track it all from the TF-HUB web dashboard.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              TF-HUB installs straight from the browser as a Progressive Web App. Staff add it to their home screen
              and it behaves like any other app — its own icon, full screen, notifications and camera access — with
              nothing to download from an app store.
            </p>
          </div>
          <div className="flex justify-center gap-6">
            <PhoneMockup screen="technician" />
            <PhoneMockup screen="housekeeping" delay={0.15} className="hidden sm:block translate-y-10" />
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28" data-testid="pwa-features">
        <div className="container-x">
          <SectionHead
            eyebrow="Installed, Not Downloaded"
            title="Everything a Native App Does — Straight From the Browser"
            sub="TF-HUB is delivered as a Progressive Web App, so field teams get real app behaviour without an app store in the way."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PWA_FEATURES.map((f, i) => {
              const Icon = PWA_ICONS[f.icon] ?? Smartphone;
              return (
                <Reveal key={f.name} delay={(i % 3) * 0.06}>
                  <div className="h-full rounded-2xl bg-white ring-1 ring-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300" data-testid={`pwa-feature-${i + 1}`}>
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand-softblue">
                      <Icon className="w-5 h-5 text-brand-blue" />
                    </span>
                    <h3 className="mt-4 font-display font-bold text-slate-900">{f.name}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-slate-50" data-testid="field-app-features">
        <div className="container-x">
          <SectionHead
            eyebrow="Inside the App"
            title={`${FIELD_APP_FEATURES.length} Features Built for the Field`}
            sub="Everything field staff need to receive work, execute it and close it — without paper, phone calls or guesswork."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FIELD_APP_FEATURES.map((f, i) => (
              <Reveal key={f.name} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-2xl bg-white ring-1 ring-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300" data-testid={`field-app-feature-${i + 1}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-extrabold text-sm text-gradient">{String(i + 1).padStart(2, "0")}</span>
                    <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
                  </div>
                  <h3 className="mt-3 font-display font-bold text-slate-900">{f.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28" data-testid="app-workflow-section">
        <div className="container-x">
          <SectionHead
            eyebrow="Connected Workflow"
            title="From Ticket to Approval — Fully Tracked"
            sub="Every step between the manager and the staff member on site happens inside TF-HUB, with a timestamped record of each action."
            className="mb-14"
            center
          />
          <Reveal>
            <div className="rounded-3xl bg-brand-navy bg-grid-dark p-8 lg:p-12 overflow-x-auto no-scrollbar">
              <div className="flex items-center min-w-max lg:min-w-0">
                {APP_WORKFLOW.map((w, i) => (
                  <div key={w} className="flex items-center shrink-0 lg:flex-1">
                    <div className="flex flex-col items-center text-center min-w-[130px]">
                      <span className={`grid place-items-center w-12 h-12 rounded-2xl font-display font-extrabold text-sm ${
                        i === APP_WORKFLOW.length - 1 ? "bg-brand-gradient text-white shadow-lg" : "bg-white/10 ring-1 ring-white/20 text-brand-cyan"
                      }`}>
                        {i + 1}
                      </span>
                      <span className="mt-3 text-xs font-semibold text-slate-300 leading-tight max-w-[120px]">{w}</span>
                    </div>
                    {i < APP_WORKFLOW.length - 1 && (
                      <span className="mx-3 mb-8 h-px w-12 lg:w-auto lg:flex-1 bg-gradient-to-r from-brand-cyan/60 to-brand-emerald/60" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-slate-50" data-testid="app-roles-section">
        <div className="container-x">
          <SectionHead
            eyebrow="One App, Every Field Team"
            title="Same App. Different Work."
            sub="There is no separate app per department. Maintenance, housekeeping, laundry and security staff install the same TF-HUB app — their role decides the screens they see and the tasks that reach them."
            className="mb-16"
            center
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
            {APP_ROLES.map((r, i) => {
              const Icon = ROLE_ICONS[r.icon] ?? Smartphone;
              return (
                <div key={r.key} className="flex flex-col items-center text-center" data-testid={`app-role-${r.key}`}>
                  <PhoneMockup screen={r.key} delay={(i % 4) * 0.1} width="w-[220px] sm:w-[240px] lg:w-full lg:max-w-[240px]" />
                  <span className="mt-8 grid place-items-center w-11 h-11 rounded-xl bg-brand-softblue">
                    <Icon className="w-5 h-5 text-brand-blue" />
                  </span>
                  <h3 className="mt-3 font-display font-bold text-lg text-slate-900">{r.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xs">{r.desc}</p>
                  <ul className="mt-4 space-y-2 text-left">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-[13px] font-semibold text-slate-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-gradient shrink-0" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {SHOW_DEMO && (
      <section className="relative py-20 lg:py-28 overflow-hidden" data-testid="mobile-demo-section">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-softblue via-white to-brand-softgreen" />
        <div className="container-x relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Book a Free Demo"
              title="See the Mobile App in Action"
              sub="We'll demonstrate the TF-HUB field app live with your facility scenarios, across every role that uses it."
            />
            <Reveal delay={0.15}>
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white ring-1 ring-slate-200 px-5 py-4">
                <Smartphone className="w-8 h-8 text-brand-blue" />
                <p className="text-sm font-semibold text-slate-700">Installs on any Android or iOS phone — no app store needed</p>
              </div>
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
