import { Mail, Phone, Globe, Linkedin, MessageCircle, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, SectionHead, Eyebrow } from "../components/common/Reveal";
import { SITE } from "../data/content";
import { SHOW_DEMO } from "../constants/features";

export default function Contact() {
  const items = [
    { icon: BuildingIcon, label: "Company", value: SITE.legalName, testid: "contact-company" },
    { icon: Globe, label: "Website", value: SITE.website, href: SITE.websiteUrl, testid: "contact-website" },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, testid: "contact-email" },
    { icon: Phone, label: "Phone", value: SITE.phoneDisplay, href: SITE.phoneUrl, testid: "contact-phone" },
    { icon: MapPin, label: "Office", value: SITE.address, testid: "contact-address" },
    { icon: Linkedin, label: "LinkedIn", value: "Follow us on LinkedIn", href: SITE.linkedin, testid: "contact-linkedin" },
  ];

  return (
    <main className="pt-28 lg:pt-36 pb-20 lg:pb-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Contact Us"
          title="Talk to the TF-HUB Team"
          sub={
            SHOW_DEMO
              ? "Questions about the platform, pricing or implementation? Reach us directly — or book a free demo and see TF-HUB live."
              : "Questions about the platform, pricing or implementation? Reach us directly using the details below."
          }
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={(i % 3) * 0.07}>
              <a
                href={it.href || "#"}
                onClick={!it.href ? (e) => e.preventDefault() : undefined}
                target={it.href && it.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                data-testid={it.testid}
                className="flex h-full flex-col rounded-2xl bg-white ring-1 ring-slate-200 p-6 hover:shadow-lg hover:ring-brand-cyan transition-all duration-300"
              >
                <it.icon className="w-5 h-5 text-brand-blue" />
                <span className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">{it.label}</span>
                <span className="mt-1.5 text-sm font-bold text-slate-800 break-words">{it.value}</span>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.14}>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-whatsapp"
              className="flex h-full flex-col rounded-2xl bg-brand-emerald text-white p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="mt-4 text-xs font-bold uppercase tracking-widest text-emerald-100">WhatsApp Enquiry</span>
              <span className="mt-1.5 text-sm font-bold">Chat with us instantly</span>
            </a>
          </Reveal>
        </div>

        {SHOW_DEMO && (
        <Reveal className="mt-14">
          <div className="rounded-3xl bg-brand-navy bg-grid-dark p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <Eyebrow dark>Ready to see more?</Eyebrow>
              <h3 className="mt-3 font-display font-extrabold text-white text-2xl lg:text-3xl tracking-tight">
                Experience Smarter Facility Management with TF-HUB.
              </h3>
            </div>
            <Link
              to="/book-demo"
              data-testid="contact-book-demo-btn"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold text-white shadow-xl hover:scale-[1.03] transition-all"
            >
              Book a Free Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
        )}
      </div>
    </main>
  );
}

function BuildingIcon(props) {
  return <MapPin {...props} />;
}
