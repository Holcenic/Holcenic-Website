import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { lenisRef, scrollToId } from "@/lib/site";
import { BookingProvider } from "@/components/site/BookingDialog";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Story } from "@/components/site/Story";
import { AhaCalculator } from "@/components/site/AhaCalculator";
import { Kolavia } from "@/components/site/Kolavia";
import { MartechBento } from "@/components/site/MartechBento";
import { Fintech } from "@/components/site/Fintech";
import { Process } from "@/components/site/Process";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { BlogPage } from "@/components/site/BlogPage";
import { CareersPage } from "@/components/site/CareersPage";

const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      const id = setTimeout(() => scrollToId(target), 80);
      return () => clearTimeout(id);
    }
  }, [location.state]);

  return (
    <>
      <Hero />
      <Marquee />
      <Story />
      <AhaCalculator />
      <Kolavia />
      <MartechBento />
      <Fintech />
      <Process />
      <FinalCta />
    </>
  );
};

const ScrollTopOnRoute = () => {
  const { pathname, state } = useLocation();
  useEffect(() => {
    if (!state?.scrollTo) window.scrollTo(0, 0);
  }, [pathname, state]);
  return null;
};

function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    let id = requestAnimationFrame(function raf(t) { lenis.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenisRef.current = null; };
  }, []);

  return (
    <BrowserRouter>
      <ScrollTopOnRoute />
      <BookingProvider>
        <div className="site">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="bottom-center" />
      </BookingProvider>
    </BrowserRouter>
  );
}

export default App;
