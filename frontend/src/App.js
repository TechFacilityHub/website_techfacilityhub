import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, Component } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FounderSection from "./components/layout/FounderSection";
import Home from "./pages/Home";
import Platform from "./pages/Platform";
import Industries from "./pages/Industries";
import IndustryDetail from "./pages/IndustryDetail";
import Modules from "./pages/Modules";
import ModuleDetail from "./pages/ModuleDetail";
import MobileApp from "./pages/MobileApp";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BookDemo from "./pages/BookDemo";
import SimplePage from "./pages/SimplePage";
import { SHOW_DEMO } from "./constants/features";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen grid place-items-center bg-slate-50 px-6">
          <div className="text-center">
            <h1 className="font-display font-extrabold text-2xl text-slate-900">Something went wrong</h1>
            <p className="mt-2 text-slate-600">Please refresh the page to continue.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LenisSetup() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    // Exposed so in-page anchors (e.g. the navbar's Contact Us) can scroll
    // through Lenis. A native scrollIntoView fights Lenis's own rAF loop.
    window.lenis = lenis;
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);
  return null;
}

function App() {
  return (
    <ErrorBoundary>
      <LenisSetup />
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:slug" element={<IndustryDetail />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/modules/:slug" element={<ModuleDetail />} />
          <Route path="/mobile-app" element={<MobileApp />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {SHOW_DEMO && <Route path="/book-demo" element={<BookDemo />} />}
          <Route path="/privacy-policy" element={<SimplePage kind="privacy" />} />
          <Route path="/terms" element={<SimplePage kind="terms" />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <FounderSection />
        <Footer />
        <Toaster position="bottom-right" richColors />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
