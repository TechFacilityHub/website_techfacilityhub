import { Link } from "react-router-dom";
import { Mail, Phone, Globe, Linkedin, MessageCircle, MapPin } from "lucide-react";
import Logo from "./Logo";
import { SITE, NAV_LINKS, INDUSTRIES, MODULES, MODULES_AVAILABLE_COUNT } from "../../data/content";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
      <div className="container-x relative py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-5 text-sm leading-relaxed text-slate-400 max-w-sm">
              {SITE.legalName} — digital facility management software. {SITE.tagline}
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a href={`mailto:${SITE.email}`} data-testid="footer-email" className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-brand-cyan" /> {SITE.email}
              </a>
              <a href={SITE.phoneUrl} data-testid="footer-phone" className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-brand-cyan" /> {SITE.phoneDisplay}
              </a>
              <a href={SITE.websiteUrl} data-testid="footer-website" className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <Globe className="w-4 h-4 text-brand-cyan" /> {SITE.website}
              </a>
              <span className="inline-flex items-center gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-brand-cyan" /> {SITE.address}
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href={SITE.linkedin}
                data-testid="footer-linkedin"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-white/5 hover:bg-brand-blue/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                data-testid="footer-whatsapp"
                aria-label="WhatsApp enquiry"
                className="p-2.5 rounded-lg bg-white/5 hover:bg-brand-emerald/40 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider">Company</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} data-testid={`footer-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li><Link to="/about" data-testid="footer-link-about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" data-testid="footer-link-contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider">Modules</h4>
            <ul className="mt-5 grid grid-cols-1 gap-3 text-sm">
              {MODULES.filter((m) => m.status === "available").slice(0, 7).map((m) => (
                <li key={m.slug}>
                  <Link to={`/modules/${m.slug}`} data-testid={`footer-module-${m.slug}`} className="hover:text-white transition-colors">
                    {m.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/modules" data-testid="footer-link-all-modules" className="text-brand-cyan font-semibold hover:text-white transition-colors">
                  View all {MODULES_AVAILABLE_COUNT} modules →
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider">Industries</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {INDUSTRIES.map((i) => (
                <li key={i.slug}>
                  <Link to={`/industries/${i.slug}`} data-testid={`footer-industry-${i.slug}`} className="hover:text-white transition-colors">
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p data-testid="footer-copyright">© 2026 {SITE.legalName}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" data-testid="footer-privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" data-testid="footer-terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
