import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal, Eyebrow, MagneticButton } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { EASE, IMG } from "@/lib/site";

const STEPS = [
  ["Diagnose", "Week 1", "We map your funnel from first search to final payment and find where growth is leaking."],
  ["Architect", "Week 2", "One plan across brand, Kolavia creators, pages and payments — no handoffs between agencies."],
  ["Ship", "Weeks 3–4", "Focused sprints that launch fast and are instrumented from day one."],
  ["Compound", "Ongoing", "We iterate on live telemetry so every win feeds the next one."],
];

export const Process = () => {
  const { open } = useBooking();
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="font-display mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              A product team, <em className="font-serif font-normal italic text-[#3341FF]">not</em> a vendor.
            </h2>
            <MagneticButton onClick={open} className="mt-7">
              Book a Demo Call <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 h-64 overflow-hidden rounded-[2rem] sm:h-80">
              <motion.img initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1.6, ease: EASE }} src={IMG.team} alt="Team planning a growth roadmap" className="h-full w-full object-cover grayscale-[30%]" />
            </div>
          </Reveal>
        </div>
        <ol className="relative">
          <div className="absolute bottom-6 left-[19px] top-6 w-px bg-black/10" />
          {STEPS.map(([t, phase, d], i) => (
            <Reveal key={t} delay={i * 0.05}>
              <li data-testid={`process-step-${i + 1}`} className="relative flex gap-6 pb-12 last:pb-0">
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0A0B0F] font-mono text-sm text-[#D7FF4F]">0{i + 1}</span>
                <div className="pt-1">
                  <span className="inline-block rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#3341FF] ring-1 ring-black/5">{phase}</span>
                  <h3 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{t}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-[#3F4652]">{d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
