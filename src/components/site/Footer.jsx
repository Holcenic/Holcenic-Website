import { useLocation, useNavigate } from "react-router-dom";
import { Logo } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { scrollToId } from "@/lib/site";

const COLS = [
  [
    "Martech",
    [
      { label: "Kolavia PLG", section: "kolavia" },
      { label: "Brand Marketing", section: "martech" },
      { label: "Influencer Marketing", section: "martech" },
      { label: "Conversion Landing Pages", section: "martech" },
      { label: "AEO, GEO & SEO", section: "martech" },
    ],
  ],
  [
    "Fintech",
    [
      { label: "Checkout Development", section: "fintech" },
      { label: "Subscription Billing", section: "fintech" },
      { label: "ROI Calculator", section: "aha" },
    ],
  ],
  [
    "Company",
    [
      { label: "The Problem", section: "story" },
      { label: "How We Work", section: "process" },
      { label: "Blog", route: "/blog" },
      { label: "Careers", route: "/careers" },
      { label: "Book a Demo Call", action: "demo" },
    ],
  ],
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const Footer = () => {
  const { open } = useBooking();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLink = (item) => {
    if (item.action === "demo") return open();
    if (item.route) {
      navigate(item.route);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (item.section) {
      if (pathname !== "/") navigate("/", { state: { scrollTo: item.section } });
      else scrollToId(item.section);
    }
  };

  return (
    <footer className="overflow-hidden pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2.5"><Logo /><span className="font-display text-lg font-bold">Holcenic</span></div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#3F4652]">Martech and Fintech growth infrastructure, engineered with a product mindset.</p>
          <button
            type="button"
            onClick={open}
            className="mt-5 inline-flex items-center rounded-full bg-[#0A0B0F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3341FF]"
          >
            Book a Demo Call →
          </button>
        </div>
        {COLS.map(([h, links]) => (
          <div key={h}>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5B6270]">{h}</p>
            <ul className="mt-4 space-y-2.5">
              {links.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleLink(item)}
                    data-testid={`footer-link-${slug(item.label)}`}
                    className="text-sm font-medium transition-colors hover:text-[#3341FF]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-2 border-t border-black/10 px-5 py-6 text-xs text-[#5B6270] sm:flex-row sm:px-8">
        <span>© {new Date().getFullYear()} Holcenic. All rights reserved.</span>
        <span>Privacy · Terms</span>
      </div>
      <p aria-hidden="true" className="font-display -mb-[0.22em] select-none text-center text-[23vw] font-bold leading-none tracking-[-0.06em] text-[#0A0B0F]/[0.06]">Holcenic</p>
    </footer>
  );
};
