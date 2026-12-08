import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "../components/common/Reveal";
import ModuleCarousel from "../components/home/ModuleCarousel";

export default function Modules() {
  return (
    <main className="pt-28 lg:pt-36 pb-20 lg:pb-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Platform Modules"
          title="Explore All 20 TF-HUB Modules"
          sub="Fourteen modules are live and available today. Six more are planned on our product roadmap — clearly marked as Coming Soon."
          className="mb-14"
        />
        <ModuleCarousel />
        <p className="mt-10 text-center text-sm text-slate-500" data-testid="modules-page-note">
          Detailed pages are available for each of the 14 available modules — open any card and click View Details.
        </p>
      </div>
    </main>
  );
}
