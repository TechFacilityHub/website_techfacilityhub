import { Reveal } from "../common/Reveal";
import { HOW_IT_WORKS } from "../../data/content";

export default function HowItWorks() {
  return (
    <div className="relative">
      <div className="hidden lg:block absolute top-[52px] left-[8%] right-[8%] h-px bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-emerald" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {HOW_IT_WORKS.map((s, i) => (
          <Reveal key={s.step} delay={i * 0.1}>
            <div className="relative flex gap-5" data-testid={`how-it-works-step-${s.step}`}>
              <div className="relative shrink-0">
                <span className="grid place-items-center w-[104px] h-[104px] rounded-full bg-white ring-1 ring-slate-200 shadow-lg font-display font-extrabold text-2xl text-gradient relative z-10">
                  {s.step}
                </span>
              </div>
              <div className="pt-2">
                <h3 className="font-display font-bold text-lg text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
