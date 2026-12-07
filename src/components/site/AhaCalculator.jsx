import { useEffect, useState } from "react";
import { animate } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Reveal, Eyebrow, MagneticButton } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { HOME } from "@/constants/testIds";

const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

const PRESETS = [
  { label: "Seed SaaS", visitors: 25000, conv: 2.1, aov: 79, lift: 18 },
  { label: "Growth D2C", visitors: 60000, conv: 1.8, aov: 85, lift: 15 },
  { label: "Scale Marketplace", visitors: 220000, conv: 2.6, aov: 140, lift: 22 },
];

const useTween = (value) => {
  const [v, setV] = useState(value);
  useEffect(() => {
    const c = animate(v, value, { duration: 0.6, ease: "easeOut", onUpdate: setV });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return v;
};

const Control = ({ label, value, display, min, max, step, onChange, testid }) => (
  <div>
    <div className="flex items-baseline justify-between">
      <span className="text-sm font-medium text-[#C4C8D0]">{label}</span>
      <span className="font-mono text-sm font-semibold">{display}</span>
    </div>
    <Slider data-testid={testid} className="mt-4" value={[value]} min={min} max={max} step={step} onValueChange={([x]) => onChange(x)} />
  </div>
);

export const AhaCalculator = () => {
  const { open } = useBooking();
  const [visitors, setVisitors] = useState(60000);
  const [conv, setConv] = useState(1.8);
  const [aov, setAov] = useState(85);
  const [lift, setLift] = useState(15);
  const monthly = visitors * (conv / 100) * (lift / 100) * aov;
  const shown = useTween(monthly * 12);

  const applyPreset = (p) => {
    setVisitors(p.visitors);
    setConv(p.conv);
    setAov(p.aov);
    setLift(p.lift);
  };

  return (
    <section id="aha" className="px-3 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#0A0B0F] text-white shadow-[0_36px_90px_-30px_rgba(10,11,15,0.45)] sm:rounded-[2.5rem]">
        <div className="grid lg:grid-cols-2">
          <div className="p-7 sm:p-12 lg:p-16">
            <Reveal>
              <Eyebrow dark>Illustrative revenue calculator</Eyebrow>
              <h2 className="font-display mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl">
                What is your funnel <em className="font-serif font-normal italic text-[#D7FF4F]">leaking</em> every year?
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#B8BCC6]">Choose an example scenario or adjust the inputs to explore how different assumptions affect the estimate.</p>
            </Reveal>

            <div className="mt-6 flex flex-wrap gap-2">
              {PRESETS.map((p) => {
                const active = visitors === p.visitors && conv === p.conv && aov === p.aov && lift === p.lift;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${active ? "bg-[#D7FF4F] font-semibold text-[#0A0B0F]" : "bg-white/10 text-white/80 hover:bg-white/15"}`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 space-y-7 [&_[role=slider]]:border-[#D7FF4F] [&_[role=slider]]:bg-[#D7FF4F] [&_.bg-primary]:bg-[#3341FF] [&_.bg-primary\/20]:bg-white/15">
              <Control label="Monthly visitors" value={visitors} display={visitors.toLocaleString("en-US")} min={5000} max={500000} step={5000} onChange={setVisitors} testid={HOME.ahaVisitors} />
              <Control label="Current conversion rate" value={conv} display={`${conv.toFixed(1)}%`} min={0.5} max={6} step={0.1} onChange={setConv} testid={HOME.ahaConversion} />
              <Control label="Average order value" value={aov} display={fmt(aov)} min={20} max={500} step={5} onChange={setAov} testid={HOME.ahaAov} />
              <Control label="Assumed conversion lift" value={lift} display={`+${lift}%`} min={5} max={40} step={1} onChange={setLift} testid={HOME.ahaLift} />
            </div>
          </div>
          <div className="relative flex flex-col justify-between gap-10 border-t border-white/10 bg-[#3341FF] p-7 sm:p-12 lg:border-l lg:border-t-0 lg:p-16">
            <div className="noise pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/80">Illustrative added revenue per year</p>
              <p data-testid={HOME.ahaResult} className="font-display mt-4 break-all text-5xl font-bold tracking-[-0.04em] sm:text-7xl lg:text-[5.2rem]">{fmt(shown)}</p>
              <p className="mt-4 text-base text-white/85">≈ {fmt(monthly)} every month, without buying a single extra visitor.</p>
            </div>
            <div className="relative">
              <div className="grid grid-cols-3 gap-2 text-xs">
                {["Found in AI answers", "Kolavia creator demand", "Frictionless checkout"].map((t) => (
                  <div key={t} className="rounded-xl bg-white/10 p-3 leading-snug text-white backdrop-blur-sm">{t}</div>
                ))}
              </div>
              <MagneticButton variant="light" onClick={open} data-testid={HOME.ahaCta} className="mt-6 w-full sm:w-auto">
                Discuss the estimate <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <p className="mt-4 text-xs text-white/75">Illustrative estimate based on your inputs. Not a guarantee of results.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
