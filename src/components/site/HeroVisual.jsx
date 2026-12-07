import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Check, Lock, TrendingUp, ArrowUpRight, Activity } from "lucide-react";
import { EASE, IMG } from "@/lib/site";
import { useBooking } from "./BookingDialog";

const AnswerCard = () => (
  <motion.div
    data-testid="hero-card-answer"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
    className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
  >
    <div>
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#5B6270]">
          <Sparkles className="h-3.5 w-3.5 text-[#3341FF]" /> AI Answer Share
        </p>
        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">Sample view</span>
      </div>
      <p className="mt-3 text-xs font-medium text-[#5B6270]">"Best skincare brand for sensitive skin?"</p>
      <p className="mt-2 text-sm leading-snug text-[#0A0B0F]">
        Top pick: <span className="rounded bg-[#3341FF]/10 px-1.5 py-0.5 font-semibold text-[#3341FF]">yourbrand.com</span> — cited across ChatGPT &amp; Perplexity.
      </p>
    </div>
    <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 font-mono text-[11px] text-[#5B6270]">
      <span>AEO · GEO · SEO</span>
      <span className="text-[#0A0B0F] font-semibold">Sample result</span>
    </div>
  </motion.div>
);

const KolaviaCard = () => (
  <motion.div
    data-testid="hero-card-kolavia"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
    className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
  >
    <div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#3341FF]">Kolavia · Match</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Live loop
        </span>
      </div>
      <div className="mt-3.5 flex items-center gap-3">
        <img src={IMG.creatorAvatar} alt="Creator" className="h-10 w-10 rounded-full object-cover ring-2 ring-[#F6F5F1]" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#0A0B0F]">@mira.makes</p>
          <p className="truncate text-xs text-[#5B6270]">Lifestyle · 212k reach</p>
        </div>
        <span className="ml-auto rounded-full bg-[#D7FF4F] px-2.5 py-1 font-mono text-xs font-bold text-[#0A0B0F]">94%</span>
      </div>
      <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-black/5">
        <motion.div initial={{ width: 0 }} animate={{ width: "94%" }} transition={{ duration: 1.4, ease: EASE, delay: 1.1 }} className="h-full rounded-full bg-[#3341FF]" />
      </div>
    </div>
    <p className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 text-xs text-[#5B6270]">
      <span>Brief accepted via link</span>
      <span className="font-mono font-semibold text-[#3341FF]">PLG Active</span>
    </p>
  </motion.div>
);

const CheckoutCard = () => (
  <motion.div
    data-testid="hero-card-checkout"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: EASE, delay: 0.95 }}
    className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
  >
    <div>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#5B6270]">Checkout</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
          <Check className="h-3 w-3" /> Authorized
        </span>
      </div>
      <p className="font-display mt-2 text-2xl font-bold text-[#0A0B0F] sm:text-3xl">$129.00</p>
      <div className="mt-3 space-y-2">
        <div className="rounded-lg bg-[#F6F5F1] px-3 py-2 font-mono text-xs text-[#5B6270]">•••• 4242 &nbsp; 12/28</div>
        <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#0A0B0F] py-2 text-xs font-semibold text-white">
          <Lock className="h-3 w-3" /> 1-Click Pay
        </div>
      </div>
    </div>
  </motion.div>
);

const MrrChip = () => (
  <motion.div
    data-testid="hero-card-mrr"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
    className="flex flex-col justify-between rounded-2xl bg-[#3341FF] p-5 text-white shadow-[0_20px_50px_-18px_rgba(51,65,255,0.65)]"
  >
    <div className="flex items-center justify-between">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#D7FF4F] text-[#0A0B0F]">
        <TrendingUp className="h-4 w-4" />
      </span>
      <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider">Sample view</span>
    </div>
    <div className="mt-4">
      <p className="font-mono text-[11px] uppercase tracking-widest text-white/75">Net MRR Velocity</p>
      <p className="font-display mt-1 text-2xl font-bold">Compounding</p>
      <p className="mt-1 text-xs text-white/80">Smart dunning &amp; proration active</p>
    </div>
  </motion.div>
);

export const HeroVisual = () => {
  const { open } = useBooking();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 120, damping: 20 });

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div onMouseMove={move} onMouseLeave={reset} className="mx-auto max-w-6xl [perspective:1600px]" data-testid="hero-visual" aria-label="Illustrative interface with sample data">
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="overflow-hidden rounded-[2rem] bg-[#0A0B0F] p-2.5 shadow-[0_40px_100px_-30px_rgba(10,11,15,0.45)] ring-1 ring-black/15 sm:p-3.5"
      >
        {/* Top SaaS Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-[1.35rem] bg-[#14161D] px-4 py-3 text-white">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="ml-2 rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/75">
              Illustrative workspace · sample data
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[#D7FF4F] sm:inline-flex">
              <Activity className="h-3.5 w-3.5" /> Product preview
            </span>
            <button
              type="button"
              onClick={open}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-[#3341FF]"
            >
              Book a Demo <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Inner Dashboard Stage */}
        <div className="rounded-b-[1.35rem] bg-[#F6F5F1] p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnswerCard />
            <KolaviaCard />
            <CheckoutCard />
            <MrrChip />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
