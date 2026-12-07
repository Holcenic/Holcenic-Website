import { ArrowRight, Calendar } from "lucide-react";
import { Reveal, MagneticButton, Logo } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { scrollToId } from "@/lib/site";
import { HOME } from "@/constants/testIds";

const Badge = () => (
  <div className="relative h-32 w-32 shrink-0 sm:h-40 sm:w-40">
    <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
      <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <text className="fill-white font-mono text-[15px] uppercase tracking-[0.3em]"><textPath href="#circ">Book a demo · Holcenic · Grow ·</textPath></text>
    </svg>
    <div className="absolute inset-0 grid place-items-center"><Logo className="h-12 w-12" /></div>
  </div>
);

export const FinalCta = () => {
  const { open } = useBooking();
  return (
    <section className="px-3 pb-8 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#0A0B0F] px-7 py-16 text-white sm:rounded-[2.5rem] sm:px-14 sm:py-24">
        <div className="noise pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-4xl font-bold leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Your next growth chapter starts with <em className="font-serif font-normal italic text-[#D7FF4F]">one demo call.</em>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#B8BCC6] sm:text-lg">Bring your funnel. Leave with a live walkthrough of Kolavia PLG, acquisition, and checkout architecture.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <MagneticButton variant="light" onClick={open} data-testid={HOME.finalCta}>
                <Calendar className="h-4 w-4" /> Book a Demo Call <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="outlineDark" onClick={() => scrollToId("kolavia")} data-testid={HOME.finalSecondary}>
                Explore Kolavia PLG
              </MagneticButton>
            </div>
          </Reveal>
          <Badge />
        </div>
      </div>
    </section>
  );
};
