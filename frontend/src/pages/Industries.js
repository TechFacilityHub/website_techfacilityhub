import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHead } from "../components/common/Reveal";
import { INDUSTRIES } from "../data/content";

export default function Industries() {
  return (
    <main className="pt-28 lg:pt-36 pb-20 lg:pb-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Industries"
          title="TF-HUB for Every Kind of Facility"
          sub="From a single hospital to a nationwide FM portfolio — see how TF-HUB solves the facility challenges specific to your industry."
          className="mb-14"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 3) * 0.08}>
              <Link
                to={`/industries/${ind.slug}`}
                data-testid={`industries-card-${ind.slug}`}
                className="group block h-80 rounded-3xl overflow-hidden ring-1 ring-slate-200 relative"
              >
                <img src={ind.image} alt={ind.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-cyan">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1.5 font-display font-bold text-white text-xl">{ind.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-300 line-clamp-2">{ind.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/15 backdrop-blur px-4 py-2 rounded-full">
                    View Industry Page <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
