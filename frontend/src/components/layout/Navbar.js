import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import { NAV_LINKS } from "../../data/content";
import { SHOW_DEMO } from "../../constants/features";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  // The founder section is rendered on every page (in App.js, above the
  // footer), so this never needs to change route first.
  const scrollToFounder = () => {
    setOpen(false);
    const el = document.getElementById("founder");
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-slate-200/70 shadow-[0_2px_20px_-8px_rgba(11,19,43,0.15)]" : "bg-white/55 backdrop-blur-md"
      }`}
    >
      <div className="container-x flex items-center justify-between h-16 lg:h-[72px]">
        <Link to="/" data-testid="nav-logo-link" aria-label="TF-HUB home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  isActive ? "text-brand-blue bg-brand-softblue" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={scrollToFounder}
            data-testid="nav-link-contact-us"
            className="px-4 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Contact Us
          </button>
        </nav>

        {SHOW_DEMO && (
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/book-demo"
              data-testid="nav-button-book-demo"
              className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-brand-gradient shadow-lg shadow-blue-500/20 hover:shadow-emerald-500/30 hover:scale-[1.03] transition-all"
            >
              Book a Free Demo
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}

        <button
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          onClick={() => setOpen(!open)}
          data-testid="nav-mobile-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-slate-200/70 overflow-hidden"
          >
            <div className="container-x py-4 flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  data-testid={`nav-mobile-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-semibold ${
                      isActive ? "text-brand-blue bg-brand-softblue" : "text-slate-700"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={scrollToFounder}
                data-testid="nav-mobile-link-contact-us"
                className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 text-left"
              >
                Contact Us
              </button>
              {SHOW_DEMO && (
                <div className="flex gap-3 pt-3">
                  <Link to="/book-demo" data-testid="nav-mobile-book-demo" className="flex-1 text-center px-4 py-3 rounded-xl text-sm font-bold text-white bg-brand-gradient">
                    Book a Free Demo
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
