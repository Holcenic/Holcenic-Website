import { Megaphone, Users, LayoutTemplate, Sparkles, ArrowUpRight, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow, MagneticButton } from "./Primitives";
import { useBooking } from "./BookingDialog";

const BrandVisual = () => (
  <div className="mt-8 grid grid-cols-4 gap-2">
    {["#0A0B0F", "#3341FF", "#D7FF4F", "#F6F5F1"].map((c) => (
      <div key={c} className="h-24 rounded-xl sm:h-28 ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-1" style={{ background: c }} />
    ))}
  </div>
);

const InfluencerVisual = () => (
  <div className="mt-8 flex items-center justify-between">
    <div className="flex -space-x-3">
      {["M", "A", "L", "K", "+"].map((l, i) => (
        <span key={l} className={`grid h-11 w-11 place-items-center rounded-full font-mono text-sm font-bold ring-4 ring-white ${i === 4 ? "bg-[#3341FF] text-white" : "bg-[#0A0B0F] text-[#D7FF4F]"}`}>{l}</span>
      ))}
    </div>
    <span className="rounded-full bg-[#F6F5F1] px-3 py-1 font-mono text-xs text-[#3F4652]">Powered by Kolavia</span>
  </div>
);

const PageVisual = () => (
  <div className="mt-8 rounded-xl bg-[#F6F5F1] p-3.5 ring-1 ring-black/5">
    <div className="flex items-center justify-between">
      <div className="flex gap-1"><span className="h-2 w-2 rounded-full bg-black/20" /><span className="h-2 w-2 rounded-full bg-black/20" /><span className="h-2 w-2 rounded-full bg-black/20" /></div>
      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700">Illustrative preview</span>
    </div>
    <div className="mt-3 h-3 w-2/3 rounded bg-[#0A0B0F]" />
    <div className="mt-2 h-2 w-1/2 rounded bg-black/15" />
    <div className="mt-3 inline-flex rounded-full bg-[#3341FF] px-3 py-1 text-xs font-semibold text-white">Book a Demo Call</div>
  </div>
);

const SearchVisual = () => (
  <div className="mt-8 grid grid-cols-3 gap-2 text-center">
    {[["AEO", "Answer engines"], ["GEO", "Generative AI"], ["SEO", "Classic search"]].map(([k, v]) => (
      <div key={k} className="rounded-xl bg-[#0A0B0F] p-3 text-white">
        <p className="font-display text-xl font-bold text-[#D7FF4F]">{k}</p>
        <p className="mt-1 text-xs text-[#C4C8D0]">{v}</p>
      </div>
    ))}
  </div>
);

const ITEMS = [
  { id: "brand", span: "lg:col-span-4", icon: Megaphone, title: "Brand Marketing", text: "Positioning, identity and campaigns that make you the obvious choice in a crowded category.", Visual: BrandVisual },
  { id: "influencer", span: "lg:col-span-2", icon: Users, title: "Influencer Marketing", text: "Creator programs run on Kolavia — matched, managed and measured.", Visual: InfluencerVisual },
  { id: "landing", span: "lg:col-span-3", icon: LayoutTemplate, title: "Conversion Landing Pages", text: "High-velocity landing pages and buyer flows built to turn paid and organic traffic into qualified pipeline.", Visual: PageVisual },
  { id: "search", span: "lg:col-span-3", icon: Sparkles, title: "AEO, GEO & SEO", text: "Get cited by ChatGPT, Perplexity and AI Overviews — and still rank on Google.", Visual: SearchVisual },
];

export const MartechBento = () => {
  const { open } = useBooking();
  return (
    <section id="martech" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Engine 01 · Martech</Eyebrow>
            <h2 className="font-display mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">Get found. Get chosen.</h2>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-sm text-base leading-relaxed text-[#3F4652] lg:text-right">Four demand-generation pillars engineered to feed your pipeline.</p>
            <MagneticButton onClick={open} className="px-5 py-2.5 text-xs">
              Book a Martech Demo <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          {ITEMS.map((it, i) => (
            <Reveal key={it.id} delay={i * 0.06} className={it.span}>
              <article data-testid={`martech-card-${it.id}`} className="group flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-black/5 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(10,11,15,0.25)] sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#F6F5F1]"><it.icon className="h-5 w-5" /></span>
                  <ArrowUpRight className="h-5 w-5 text-[#5B6270] transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3341FF]" />
                </div>
                <h3 className="font-display mt-6 text-2xl font-bold tracking-tight">{it.title}</h3>
                <p className="mt-2 max-w-md text-base leading-relaxed text-[#3F4652]">{it.text}</p>
                <div className="mt-auto"><it.Visual /></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
