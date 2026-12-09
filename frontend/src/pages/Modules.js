import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "../components/common/Reveal";
import ModuleCarousel from "../components/home/ModuleCarousel";
import { MODULES, MODULES_AVAILABLE_COUNT, MODULES_PLANNED_COUNT } from "../data/content";

export default function Modules() {
  return (
    <main className="pt-28 lg:pt-36 pb-20 lg:pb-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Platform Modules"
          title={`Explore All ${MODULES.length} TF-HUB Modules`}
          sub={
            MODULES_PLANNED_COUNT > 0
              ? `${MODULES_AVAILABLE_COUNT} modules are live and available today. ${MODULES_PLANNED_COUNT} more ${MODULES_PLANNED_COUNT === 1 ? "is" : "are"} planned on our product roadmap — clearly marked as Coming Soon.`
              : `All ${MODULES_AVAILABLE_COUNT} modules are live and available today.`
          }
          className="mb-14"
        />
        <ModuleCarousel />
        <p className="mt-10 text-center text-sm text-slate-500" data-testid="modules-page-note">
          Detailed pages are available for each of the {MODULES_AVAILABLE_COUNT} available modules — open any card and click View Details.
        </p>
      </div>
    </main>
  );
}
