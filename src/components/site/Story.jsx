import { Search, MessagesSquare, CreditCard, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Primitives";
import { useBooking } from "./BookingDialog";

const CHAPTERS = [
  { n: "01", icon: Search, topic: "Search visibility", title: "You're invisible where buyers now ask.", text: "Search moved into AI answers. If ChatGPT, Perplexity and Google's AI Overviews don't cite you, you don't exist in the shortlist.", fix: "AEO · GEO · SEO" },
  { n: "02", icon: MessagesSquare, topic: "Creator operations", title: "Creator deals live in DMs and spreadsheets.", text: "Finding the right creators, briefing them, signing and paying them — scattered across inboxes, with no line back to revenue.", fix: "Kolavia PLG + Influencer Marketing" },
  { n: "03", icon: CreditCard, topic: "Checkout experience", title: "Revenue quietly leaks at checkout.", text: "Clunky payment flows, failed renewals and rigid pricing lose customers you already paid to acquire.", fix: "Checkout + Subscription Billing" },
];

export const Story = () => {
  const { open } = useBooking();
  return (
    <section id="story" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>The problem</Eyebrow>
            <h2 className="font-display mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Your growth stack is a <em className="font-serif font-normal italic text-[#3341FF]">patchwork.</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#3F4652] sm:text-lg">
              One agency for brand, another for influencers, a freelancer for pages, a dev shop for payments. Nobody owns the full journey — so nobody owns the result.
            </p>
            <div className="mt-10 hidden rounded-3xl bg-[#0A0B0F] p-7 text-white shadow-[0_24px_60px_-24px_rgba(10,11,15,0.45)] lg:block">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D7FF4F]">The Holcenic shift</p>
              <p className="font-display mt-3 text-2xl font-semibold leading-snug">One team. Two engines. From first search to final payment.</p>
              <button
                type="button"
                onClick={open}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0B0F] transition-colors hover:bg-[#D7FF4F]"
              >
                Book a Stack Audit Demo <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>
        </div>
        <div className="space-y-5">
          {CHAPTERS.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.05}>
              <article data-testid={`story-chapter-${c.n}`} className="group rounded-3xl bg-white p-7 ring-1 ring-black/5 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(10,11,15,0.25)] sm:p-10">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-[#5B6270]">{c.n}</span>
                    <span className="rounded-full bg-[#3341FF]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#3341FF]">{c.topic}</span>
                  </div>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#F6F5F1] transition-colors duration-500 group-hover:bg-[#3341FF] group-hover:text-white"><c.icon className="h-5 w-5" /></span>
                </div>
                <h3 className="font-display mt-8 text-2xl font-bold tracking-tight sm:text-3xl">{c.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#3F4652]">{c.text}</p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/5 pt-5 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5B6270]">Fixed by</span>
                    <span className="font-semibold text-[#3341FF]">{c.fix}</span>
                  </div>
                  <button type="button" onClick={open} className="font-mono text-xs font-semibold text-[#0A0B0F] hover:text-[#3341FF]">
                    Fix this →
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal className="lg:hidden">
            <div className="rounded-3xl bg-[#0A0B0F] p-7 text-white">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D7FF4F]">The Holcenic shift</p>
              <p className="font-display mt-3 text-2xl font-semibold leading-snug">One team. Two engines. From first search to final payment.</p>
              <button
                type="button"
                onClick={open}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0B0F]"
              >
                Book a Stack Audit Demo <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
