import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import { HeroVisual } from "./HeroVisual";
import { MagneticButton } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { EASE, scrollToId } from "@/lib/site";
import { HOME } from "@/constants/testIds";

const LINES = [
  <>Revenue infrastructure,</>,
  <>engineered like a <em className="font-serif font-normal italic text-[#3341FF]">product.</em></>,
];

const CAPABILITY_PILLARS = [
  ["Search", "SEO, AEO and GEO visibility"],
  ["Creators", "Creator workflows with Kolavia"],
  ["Checkout", "Payment journeys and integrations"],
  ["Billing", "Subscription and renewal flows"],
];

const fade = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, ease: EASE, delay },
});

export const Hero = () => {
  const { open } = useBooking();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -35]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pb-16 pt-24 sm:pt-32 lg:pb-24">
      <div className="hero-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-16 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(51,65,255,0.12)_0%,rgba(215,255,79,0.10)_42%,transparent_72%)] blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered First-Load Hero with Book a Demo Call squarely in the middle */}
        <motion.div style={{ y: yText }} className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h1
            data-testid={HOME.heroHeadline}
            className="font-display mt-2 text-[2.75rem] font-bold leading-[0.98] tracking-[-0.045em] sm:mt-4 sm:text-6xl lg:text-[5rem]"
          >
            {LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%", rotate: 2 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1.0, ease: EASE, delay: 0.25 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fade(0.55)} className="mt-5 max-w-2xl text-base leading-relaxed text-[#3F4652] sm:text-lg">
            Unify AI search visibility, product-led creator workflows in <strong className="font-semibold text-[#0A0B0F]">Kolavia</strong>, and high-converting checkout &amp; subscription billing — built by one dedicated product team.
          </motion.p>

          {/* Middle of First Load Page: Centered Book a Demo Call CTA */}
          <motion.div
            {...fade(0.7)}
            className="mt-8 flex w-full max-w-xl flex-col items-center justify-center gap-3 rounded-3xl bg-white/80 p-2.5 shadow-[0_24px_60px_-24px_rgba(10,11,15,0.22)] ring-1 ring-black/10 backdrop-blur-xl sm:w-auto sm:flex-row sm:rounded-full"
          >
            <MagneticButton
              variant="accent"
              onClick={open}
              data-testid={HOME.heroPrimaryCta}
              className="w-full px-7 py-3.5 shadow-[0_12px_28px_-10px_rgba(51,65,255,0.65)] sm:w-auto"
            >
              <Calendar className="h-4 w-4" />
              Book a Demo Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              variant="ghost"
              onClick={() => scrollToId("kolavia")}
              data-testid={HOME.heroSecondaryCta}
              className="w-full ring-0 hover:bg-black/5 sm:w-auto"
            >
              Explore Kolavia
            </MagneticButton>
          </motion.div>

          <motion.div
            {...fade(0.85)}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#5B6270]"
          >
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#3341FF]" /> 30-min live product walkthrough</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#3341FF]" /> Custom funnel &amp; billing audit</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#3341FF]" /> Built for D2C, SaaS &amp; Marketplaces</span>
          </motion.div>
        </motion.div>

        {/* Centered Premium B2B SaaS Workspace Preview */}
        <motion.div style={{ y: yVisual }} className="mt-12 sm:mt-14">
          <HeroVisual />
        </motion.div>

        {/* Revenue journey capabilities */}
        <motion.div
          {...fade(1.0)}
          className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {CAPABILITY_PILLARS.map(([val, label]) => (
            <div key={label} className="rounded-2xl bg-white/80 px-5 py-4 text-center ring-1 ring-black/5 backdrop-blur">
              <p className="font-display text-2xl font-bold tracking-tight text-[#0A0B0F] sm:text-3xl">{val}</p>
              <p className="mt-1 text-xs text-[#5B6270]">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
