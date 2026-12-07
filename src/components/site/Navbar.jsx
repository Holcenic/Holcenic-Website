import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, CreditCard, Layers, LineChart, Menu, Sparkles, Workflow } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { scrollToId, EASE } from "@/lib/site";
import { HOME } from "@/constants/testIds";
import { OPEN_ROLES } from "./CareersPage";

const SOLUTION_LINKS = [
  { id: "martech", label: "Martech Engine", desc: "Brand, influencer ops, CRO & AEO/GEO", icon: Sparkles },
  { id: "fintech", label: "Fintech & Billing", desc: "Checkouts, subscriptions & dunning recovery", icon: CreditCard },
  { id: "story", label: "Why Holcenic", desc: "Replacing patchwork agencies with one stack", icon: Layers },
  { id: "process", label: "How We Work", desc: "2-week product sprints from audit to scale", icon: Workflow },
  { id: "aha", label: "ROI Calculator", desc: "Estimate annual funnel revenue leaked", icon: LineChart },
];

export const Navbar = () => {
  const { open } = useBooking();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const goSection = (id) => {
    setMenu(false);
    setSolutionsOpen(false);
    if (pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      scrollToId(id);
    }
  };

  const goRoute = (to) => {
    setMenu(false);
    setSolutionsOpen(false);
    navigate(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const linkCls = (active) =>
    `inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      active ? "bg-[#0A0B0F] text-white" : "text-[#3F4652] hover:bg-black/5 hover:text-[#0A0B0F]"
    }`;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"
    >
      <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2 transition-all duration-500 sm:px-5 ${scrolled ? "bg-white/85 shadow-[0_12px_36px_-10px_rgba(10,11,15,0.12)] ring-1 ring-black/10 backdrop-blur-xl" : "bg-white/60 ring-1 ring-black/5 backdrop-blur-md"}`}>
        <button onClick={() => goSection("top")} data-testid={HOME.navLogo} className="flex items-center gap-2.5">
          <Logo className="h-8 w-8" />
          <span className="font-display text-lg font-bold tracking-tight">Holcenic</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          <button
            onClick={() => goSection("kolavia")}
            data-testid="nav-link-kolavia"
            className={linkCls(false)}
          >
            <span>Kolavia</span>
            <span className="rounded-full bg-[#3341FF]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#3341FF]">
              PLG
            </span>
          </button>

          {/* Solutions Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setSolutionsOpen((v) => !v)}
              data-testid="nav-link-solutions"
              className={linkCls(solutionsOpen)}
            >
              <span>Solutions</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {solutionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE }}
                  className="absolute left-0 top-full mt-3 w-80 rounded-3xl bg-white p-2.5 shadow-[0_28px_70px_-20px_rgba(10,11,15,0.28)] ring-1 ring-black/10"
                >
                  {SOLUTION_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goSection(item.id)}
                        data-testid={`nav-link-${item.id}`}
                        className="group flex w-full items-start gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-[#F6F5F1]"
                      >
                        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#F6F5F1] text-[#0A0B0F] transition-colors group-hover:bg-[#3341FF] group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#0A0B0F]">{item.label}</p>
                          <p className="text-xs text-[#5B6270]">{item.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => goRoute("/blog")}
            data-testid="nav-link-blog"
            className={linkCls(pathname === "/blog")}
          >
            Blog
          </button>

          <button
            onClick={() => goRoute("/careers")}
            data-testid="nav-link-careers"
            className={linkCls(pathname === "/careers")}
          >
            <span>Careers</span>
            <span className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold ${pathname === "/careers" ? "bg-[#D7FF4F] text-[#0A0B0F]" : "bg-[#0A0B0F] text-[#D7FF4F]"}`}>
              {OPEN_ROLES.length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => goSection("aha")}
            className="hidden rounded-full px-3.5 py-2 text-xs font-semibold text-[#3F4652] transition-colors hover:bg-black/5 hover:text-[#0A0B0F] lg:inline-flex"
          >
            ROI Calculator
          </button>
          <button onClick={open} data-testid={HOME.navCta} className="group hidden items-center gap-1.5 rounded-full bg-[#0A0B0F] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#3341FF] sm:inline-flex">
            Book a Demo Call <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger asChild>
              <button data-testid={HOME.navMenuToggle} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-black/10 md:hidden">
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] overflow-y-auto bg-[#F6F5F1]">
              <SheetTitle className="font-display text-left text-xl">Holcenic</SheetTitle>
              <div className="mt-6 flex flex-col gap-1">
                <button onClick={() => goSection("kolavia")} data-testid="mobile-nav-link-kolavia" className="font-display flex items-center justify-between border-b border-black/10 py-3.5 text-left text-2xl font-semibold tracking-tight">
                  <span>Kolavia</span>
                  <span className="rounded-full bg-[#3341FF]/10 px-2.5 py-1 font-mono text-xs text-[#3341FF]">PLG</span>
                </button>
                {SOLUTION_LINKS.map((item) => (
                  <button key={item.id} onClick={() => goSection(item.id)} data-testid={`mobile-nav-link-${item.id}`} className="font-display border-b border-black/10 py-3.5 text-left text-2xl font-semibold tracking-tight">
                    {item.label}
                  </button>
                ))}
                <button onClick={() => goRoute("/blog")} data-testid="mobile-nav-link-blog" className="font-display border-b border-black/10 py-3.5 text-left text-2xl font-semibold tracking-tight">
                  Blog
                </button>
                <button onClick={() => goRoute("/careers")} data-testid="mobile-nav-link-careers" className="font-display flex items-center justify-between border-b border-black/10 py-3.5 text-left text-2xl font-semibold tracking-tight">
                  <span>Careers</span>
                  <span className="rounded-full bg-[#0A0B0F] px-2.5 py-1 font-mono text-xs text-[#D7FF4F]">{OPEN_ROLES.length} open</span>
                </button>
              </div>
              <button onClick={() => { setMenu(false); open(); }} data-testid="mobile-nav-cta" className="mt-8 w-full rounded-full bg-[#3341FF] py-4 text-sm font-semibold text-white">
                Book a Demo Call
              </button>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
};
