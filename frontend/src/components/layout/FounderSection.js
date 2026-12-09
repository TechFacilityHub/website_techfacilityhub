import { Mail, Phone, User } from "lucide-react";
import { Reveal, Eyebrow } from "../common/Reveal";
import { FOUNDER } from "../../data/content";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="relative py-16 lg:py-20 overflow-hidden scroll-mt-24"
      data-testid="founder-section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-softblue via-white to-brand-softgreen" />
      <div className="container-x relative">
        <Reveal>
          <div className="rounded-3xl bg-white ring-1 ring-slate-200 shadow-[0_30px_70px_-30px_rgba(11,19,43,0.25)] p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
              <div className="flex items-center gap-5 lg:shrink-0">
                <span className="grid place-items-center w-16 h-16 rounded-2xl bg-brand-gradient shadow-lg shadow-blue-500/25">
                  <User className="w-8 h-8 text-white" />
                </span>
                <div>
                  <Eyebrow>{FOUNDER.role}</Eyebrow>
                  <h2
                    className="mt-2 font-display font-extrabold text-slate-900 text-2xl sm:text-3xl tracking-tight"
                    data-testid="founder-name"
                  >
                    {FOUNDER.name}
                  </h2>
                </div>
              </div>

              <div className="hidden lg:block w-px self-stretch bg-slate-200" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                <a
                  href={FOUNDER.phoneUrl}
                  data-testid="founder-phone"
                  className="group flex items-center gap-3.5 rounded-2xl bg-slate-50 ring-1 ring-slate-200 px-5 py-4 hover:ring-brand-cyan hover:bg-white transition-all"
                >
                  <Phone className="w-5 h-5 text-brand-blue shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Mobile</span>
                    <span className="block text-sm font-bold text-slate-800 group-hover:text-brand-blue transition-colors">
                      {FOUNDER.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${FOUNDER.email}`}
                  data-testid="founder-email"
                  className="group flex items-center gap-3.5 rounded-2xl bg-slate-50 ring-1 ring-slate-200 px-5 py-4 hover:ring-brand-cyan hover:bg-white transition-all"
                >
                  <Mail className="w-5 h-5 text-brand-blue shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Email</span>
                    <span className="block text-sm font-bold text-slate-800 group-hover:text-brand-blue transition-colors break-all">
                      {FOUNDER.email}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
