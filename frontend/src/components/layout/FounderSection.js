import { Mail, Phone, Quote } from "lucide-react";
import { Reveal, Eyebrow } from "../common/Reveal";
import { FOUNDER } from "../../data/content";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="relative py-20 lg:py-28 overflow-hidden scroll-mt-24"
      data-testid="founder-section"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-softblue to-white" />

      <div className="container-x relative">
        <Reveal className="text-center">
          <div className="flex flex-col items-center">
            <Eyebrow>Meet Our Founder &amp; CEO</Eyebrow>
          </div>
        </Reveal>

        <div className="mt-12 mx-auto max-w-2xl flex flex-col items-center text-center">
          <Reveal>
            <div className="relative">
              <span className="absolute -inset-2 rounded-full bg-brand-gradient opacity-90 blur-[2px]" aria-hidden="true" />
              <img
                src={FOUNDER.photo}
                alt={`${FOUNDER.name}, ${FOUNDER.role} of ${FOUNDER.company}`}
                width="176"
                height="176"
                loading="lazy"
                data-testid="founder-photo"
                className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full object-cover object-top ring-4 ring-white shadow-[0_24px_50px_-18px_rgba(11,19,43,0.45)]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              className="mt-8 font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight"
              data-testid="founder-name"
            >
              {FOUNDER.name}
            </h2>
            <p className="mt-2 text-sm font-bold text-brand-blue">
              {FOUNDER.role} — {FOUNDER.company}
            </p>
          </Reveal>

          <Reveal delay={0.14} className="w-full">
            <div className="mt-7 space-y-4">
              {FOUNDER.bio.map((p) => (
                <p key={p} className="text-base text-slate-600 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-7 text-base text-slate-700">
              <span className="font-bold text-slate-900">{FOUNDER.visionLabel}:</span> {FOUNDER.vision}
            </p>
          </Reveal>

          <Reveal delay={0.26} className="w-full">
            <figure className="mt-9 relative rounded-2xl bg-white ring-1 ring-slate-200 shadow-[0_20px_45px_-25px_rgba(11,19,43,0.3)] px-7 py-6">
              <Quote className="absolute -top-3 left-6 w-7 h-7 text-brand-cyan" aria-hidden="true" />
              <blockquote className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug">
                &ldquo;{FOUNDER.quote}&rdquo;
              </blockquote>
            </figure>
          </Reveal>

          <Reveal delay={0.32} className="w-full">
            <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:justify-center gap-4">
              <a
                href={FOUNDER.phoneUrl}
                data-testid="founder-phone"
                className="group flex items-center gap-3.5 rounded-2xl bg-white ring-1 ring-slate-200 px-4 sm:px-5 py-4 text-left hover:ring-brand-cyan hover:shadow-lg transition-all"
              >
                <Phone className="w-5 h-5 text-brand-blue shrink-0" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Mobile</span>
                  <span className="block whitespace-nowrap text-xs sm:text-sm font-bold text-slate-800 group-hover:text-brand-blue transition-colors">
                    {FOUNDER.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${FOUNDER.email}`}
                data-testid="founder-email"
                className="group flex items-center gap-3.5 rounded-2xl bg-white ring-1 ring-slate-200 px-4 sm:px-5 py-4 text-left hover:ring-brand-cyan hover:shadow-lg transition-all"
              >
                <Mail className="w-5 h-5 text-brand-blue shrink-0" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Email</span>
                  <span className="block whitespace-nowrap text-xs sm:text-sm font-bold text-slate-800 group-hover:text-brand-blue transition-colors">
                    {FOUNDER.email}
                  </span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
