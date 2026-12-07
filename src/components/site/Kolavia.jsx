import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Zap, Share2, Layers, BarChart3, Sparkles } from "lucide-react";
import { Reveal, Eyebrow, MagneticButton } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { EASE, IMG, scrollToId } from "@/lib/site";
import { HOME } from "@/constants/testIds";

const Discover = () => (
  <div className="space-y-2.5">
    {[["@mira.makes", "Lifestyle", 94], ["@chef.arjun", "Food", 88], ["@runwithlea", "Fitness", 81]].map(([h, c, s]) => (
      <div key={h} className="flex items-center gap-3 rounded-xl bg-[#F6F5F1] p-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0A0B0F] font-mono text-xs text-[#D7FF4F]">{h[1].toUpperCase()}</span>
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{h}</p><p className="text-xs text-[#5B6270]">{c}</p></div>
        <span className="font-mono text-sm font-bold text-[#3341FF]">{s}%</span>
      </div>
    ))}
  </div>
);

const Contract = () => (
  <div className="space-y-2.5">
    {["Brief shared", "Deliverables agreed", "Contract e-signed", "Payment milestones set"].map((t, i) => (
      <div key={t} className="flex items-center gap-3 text-sm">
        <span className={`grid h-6 w-6 place-items-center rounded-full ${i < 3 ? "bg-[#3341FF] text-white" : "ring-1 ring-black/15"}`}>{i < 3 && <Check className="h-3.5 w-3.5" />}</span>
        <span className={i < 3 ? "font-medium" : "text-[#5B6270]"}>{t}</span>
      </div>
    ))}
  </div>
);

const Collaborate = () => (
  <div className="space-y-2.5 text-sm">
    <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#F6F5F1] p-3">Draft reel uploaded — v2 with product close-ups.</div>
    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#3341FF] p-3 text-white">Love it. Approved for Friday.</div>
    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D7FF4F] px-3 py-1 text-xs font-semibold"><Check className="h-3 w-3" /> Approved</div>
  </div>
);

const Measure = () => (
  <div className="flex h-28 items-end gap-2">
    {[35, 52, 44, 68, 61, 82, 95].map((h, i) => (
      <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ duration: 0.8, ease: EASE, delay: i * 0.05 }} className={`flex-1 rounded-t-md ${i === 6 ? "bg-[#3341FF]" : "bg-[#0A0B0F]/15"}`} />
    ))}
  </div>
);

const TABS = [
  { id: "discover", label: "Discover", title: "Find creators by audience fit, not follower count.", panel: Discover },
  { id: "contracts", label: "Brief & contract", title: "Briefs, contracts and payouts in one flow.", panel: Contract },
  { id: "collaborate", label: "Collaborate", title: "Review and approve content without the email chase.", panel: Collaborate },
  { id: "measure", label: "Measure", title: "See which creators actually drive revenue.", panel: Measure },
];

const PLG_STRATEGIES = [
  {
    id: "time-to-aha",
    icon: Zap,
    tag: "Activation · First experience",
    title: "Zero-Friction Time-to-Aha",
    summary: "Paste a brand URL and preview matched creators before hitting a paywall or sales gate.",
    mechanic: "Self-serve interactive workspace pre-populated with live creator fit scores and sample campaign briefs.",
    outcome: "Preview a creator shortlist",
    steps: ["Paste domain URL", "Instant AI creator shortlist", "Send 1st brief free"],
  },
  {
    id: "viral-loop",
    icon: Share2,
    tag: "Acquisition · Invitations",
    title: "Creator-to-Brand Invite Flywheel",
    summary: "Every brief, approval thread, and payout link turns external creators into organic product advocates.",
    mechanic: "Creators claim free Kolavia portfolios upon payout and bring partner brands back into the workspace.",
    outcome: "Invite partners into a shared workflow",
    steps: ["Brand sends magic brief", "Creator joins in 1 click", "Creator refers new brands"],
  },
  {
    id: "usage-expansion",
    icon: Layers,
    tag: "Expansion · Product-qualified leads",
    title: "Usage-Based Seat & GMV Expansion",
    summary: "Teams start free on their first campaign and naturally upgrade as creator volume and payouts scale.",
    mechanic: "Automated PQL alerts trigger when teams hit 5+ active briefs, multi-brand approvals, or escrow payouts.",
    outcome: "Surface expansion opportunities",
    steps: ["Free starter campaign", "Multi-seat approvals", "Automated escrow tier"],
  },
  {
    id: "proof-embeds",
    icon: BarChart3,
    tag: "Retention · Attribution",
    title: "Shareable Attribution Snapshots",
    summary: "Live campaign ROI cards circulate inside Slack and board decks, driving bottom-up team adoption.",
    mechanic: "Branded read-only links showcase creator CAC, ROAS, and revenue lift without requiring extra logins.",
    outcome: "Share campaign performance clearly",
    steps: ["Track live creator GMV", "Export board-ready link", "New teams request access"],
  },
];

export const Kolavia = () => {
  const { open } = useBooking();
  const [tab, setTab] = useState(TABS[0]);
  const [plg, setPlg] = useState(PLG_STRATEGIES[0]);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const Panel = tab.panel;
  const PlgIcon = plg.icon;

  return (
    <section id="kolavia" ref={ref} className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Eyebrow>Our flagship product · Kolavia</Eyebrow>
            <h2 className="font-display mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Where brands and creators <em className="font-serif font-normal italic text-[#3341FF]">actually</em> collaborate.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3F4652] sm:text-lg">
              Kolavia is our product-led collaboration platform between brands and creators — from discovery to payout, powered by built-in PLG growth loops.
            </p>
          </div>
          <MagneticButton variant="accent" onClick={open} className="self-start lg:self-end">
            Book a Kolavia Demo <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-2">
            {TABS.map((t, i) => (
              <button key={t.id} onClick={() => setTab(t)} data-testid={`kolavia-feature-${t.id}`} className={`group rounded-2xl p-5 text-left transition-[background-color,box-shadow] duration-500 sm:p-6 ${tab.id === t.id ? "bg-white shadow-[0_20px_50px_-30px_rgba(10,11,15,0.35)] ring-1 ring-black/5" : "hover:bg-white/60"}`}>
                <div className="flex items-center gap-4">
                  <span className={`font-mono text-xs ${tab.id === t.id ? "text-[#3341FF]" : "text-[#5B6270]"}`}>0{i + 1}</span>
                  <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{t.label}</span>
                </div>
                {tab.id === t.id && <p className="mt-2 pl-9 text-sm leading-relaxed text-[#3F4652]">{t.title}</p>}
              </button>
            ))}
            <MagneticButton variant="accent" onClick={open} data-testid={HOME.kolaviaCta} className="mt-4 self-start">
              Request a Kolavia demo <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="spotlight-frame relative h-[460px] overflow-hidden rounded-[2rem] bg-[#0A0B0F] sm:h-[560px]">
            <motion.img style={{ y: imgY }} src={IMG.creator} alt="Creator filming a brand collaboration" className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,transparent_20%,rgba(10,11,15,0.75)_80%)]" />
            <div className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-white backdrop-blur-md">Kolavia workspace</div>
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-8 sm:left-8 sm:w-[360px]">
              <AnimatePresence initial={false}>
                <motion.div key={tab.id} data-testid="kolavia-panel" initial={{ opacity: 0, y: 24, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, position: "absolute", inset: 0 }} transition={{ duration: 0.6, ease: EASE }} className="rounded-2xl bg-white p-5 shadow-2xl">
                  <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#5B6270]">{tab.label}</p>
                  <Panel />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* PLG Strategies — Exclusively in Kolavia */}
        <Reveal delay={0.1}>
          <div data-testid="kolavia-plg-strategies" className="mt-12 overflow-hidden rounded-[2rem] bg-[#0A0B0F] p-6 text-white shadow-[0_32px_90px_-30px_rgba(10,11,15,0.5)] sm:rounded-[2.5rem] sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D7FF4F]">
                  <Sparkles className="h-3.5 w-3.5" /> Kolavia · Built-in PLG Strategies
                </div>
                <h3 className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Product-led growth engineered into <em className="font-serif font-normal italic text-[#D7FF4F]">every workflow.</em>
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8BCC6] sm:text-base">
                  Unlike traditional creator tools gated behind sales calls, Kolavia compounds acquisition, activation, and expansion natively inside the product.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton variant="light" onClick={open} data-testid="kolavia-plg-demo-cta">
                  Book a Demo Call <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton variant="outlineDark" onClick={() => scrollToId("aha")}>
                  Estimate ROI
                </MagneticButton>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              {/* Strategy Selector Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {PLG_STRATEGIES.map((s, idx) => {
                  const active = plg.id === s.id;
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setPlg(s)}
                      data-testid={`kolavia-plg-strategy-${s.id}`}
                      className={`group flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-300 ${
                        active
                          ? "bg-[#3341FF] text-white shadow-[0_18px_40px_-15px_rgba(51,65,255,0.8)]"
                          : "bg-white/[0.05] text-white ring-1 ring-white/10 hover:bg-white/[0.09]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className={`grid h-9 w-9 place-items-center rounded-xl ${active ? "bg-[#D7FF4F] text-[#0A0B0F]" : "bg-white/10 text-[#D7FF4F]"}`}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className={`font-mono text-[11px] uppercase tracking-wider ${active ? "text-white/90" : "text-[#9CA3AF]"}`}>
                            0{idx + 1}
                          </span>
                        </div>
                        <p className={`mt-4 font-mono text-[11px] uppercase tracking-wider ${active ? "text-[#D7FF4F]" : "text-[#9CA3AF]"}`}>
                          {s.tag}
                        </p>
                        <h4 className="font-display mt-1.5 text-lg font-bold tracking-tight">{s.title}</h4>
                        <p className={`mt-2 text-xs leading-relaxed ${active ? "text-white/90" : "text-[#B8BCC6]"}`}>{s.summary}</p>
                      </div>
                      <div className={`mt-4 border-t pt-3 font-mono text-xs ${active ? "border-white/20 text-[#D7FF4F]" : "border-white/10 text-white/75"}`}>
                        {s.outcome}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active PLG Strategy Deep-Dive Panel */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#141720] p-6 ring-1 ring-white/10 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={plg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-[#D7FF4F]">
                        <PlgIcon className="h-3.5 w-3.5" /> {plg.tag}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">Workflow example</span>
                    </div>

                    <h4 className="font-display mt-5 text-2xl font-bold tracking-tight text-white">{plg.title}</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C4C8D0]">{plg.mechanic}</p>

                    <div className="mt-6">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#9CA3AF]">PLG Execution Loop</p>
                      <div className="mt-3 space-y-2.5">
                        {plg.steps.map((step, idx) => (
                          <div key={step} className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-3.5 py-2.5 ring-1 ring-white/5">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#3341FF] font-mono text-xs font-bold text-white">
                              {idx + 1}
                            </span>
                            <span className="text-sm font-medium text-white">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#9CA3AF]">See Kolavia's PLG workspace live with your brand URL.</p>
                  <button
                    type="button"
                    onClick={open}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D7FF4F] px-4 py-2 text-xs font-bold text-[#0A0B0F] transition-colors hover:bg-white"
                  >
                    Demo Kolavia PLG <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
