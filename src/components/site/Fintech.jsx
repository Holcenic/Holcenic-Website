import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Lock, RefreshCw, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow, MagneticButton } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { EASE, IMG } from "@/lib/site";

const METHODS = [
  { name: "Card", detail: "•••• 4242 4242 4242 · Instant auth", amount: "$249.00" },
  { name: "Wallet", detail: "Apple Pay / Google Pay · 1-tap", amount: "$249.00" },
  { name: "UPI", detail: "founder@okaxis · Zero fee rail", amount: "₹20,650" },
  { name: "Bank", detail: "ACH / SEPA Direct · Verified", amount: "$249.00" },
];

const PLANS = [
  { name: "Starter", price: "$19", note: "Self-serve entry" },
  { name: "Growth", price: "$79", note: "Most popular · 5 seats" },
  { name: "Scale", price: "Usage", note: "Metered + custom SLA" },
];

const CheckoutMock = () => {
  const [method, setMethod] = useState(METHODS[0]);
  return (
    <div className="rounded-2xl bg-[#F6F5F1] p-4 ring-1 ring-black/5">
      <div className="flex flex-wrap gap-2 text-xs font-medium">
        {METHODS.map((m) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setMethod(m)}
            className={`rounded-full px-3 py-1.5 transition-colors ${method.name === m.name ? "bg-[#0A0B0F] text-white" : "bg-white ring-1 ring-black/10 hover:bg-black/5"}`}
          >
            {m.name}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-white px-3.5 py-3 font-mono text-xs text-[#3F4652] ring-1 ring-black/5">
        {method.detail}
      </div>
      <motion.div whileHover={{ scale: 1.01 }} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#3341FF] py-3 text-sm font-semibold text-white">
        <Lock className="h-3.5 w-3.5" /> Pay {method.amount}
      </motion.div>
    </div>
  );
};

const BillingMock = () => {
  const [selected, setSelected] = useState("Growth");
  return (
    <div className="rounded-2xl bg-[#F6F5F1] p-4 ring-1 ring-black/5">
      <div className="grid grid-cols-3 gap-2 text-center">
        {PLANS.map((p) => {
          const active = selected === p.name;
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => setSelected(p.name)}
              className={`rounded-xl p-3 text-left transition-all ${active ? "bg-[#0A0B0F] text-white shadow-sm" : "bg-white hover:bg-white/80"}`}
            >
              <p className="text-xs opacity-75">{p.name}</p>
              <p className="font-display text-lg font-bold">{p.price}</p>
              <p className={`mt-1 text-[10px] ${active ? "text-[#D7FF4F]" : "text-[#5B6270]"}`}>{p.note}</p>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between text-xs">
        {["Trial", "Active", "Renewal", "Recovered"].map((s, i) => (
          <span key={s} className="flex flex-col items-center gap-1.5">
            <span className={`grid h-6 w-6 place-items-center rounded-full ${i === 3 ? "bg-[#D7FF4F]" : "bg-[#3341FF] text-white"}`}>{i === 3 ? <RefreshCw className="h-3 w-3" /> : <Check className="h-3 w-3" />}</span>
            <span className="text-[#3F4652]">{s}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const SERVICES = [
  { id: "checkout", title: "Checkout Development", text: "Fast, trustworthy checkouts that convert on every device and payment method.", points: ["One-page & embedded checkouts", "Local methods & multi-currency", "Built on the providers you use"], Mock: CheckoutMock },
  { id: "billing", title: "Subscription Billing", text: "Pricing that flexes with your product — and renewals that don't silently fail.", points: ["Plans, trials & usage metering", "Upgrades, proration & invoicing", "Dunning & failed-payment recovery"], Mock: BillingMock },
];

export const Fintech = () => {
  const { open } = useBooking();
  return (
    <section id="fintech" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Engine 02 · Fintech</Eyebrow>
            <h2 className="font-display mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Payments that feel <em className="font-serif font-normal italic text-[#3341FF]">invisible.</em> Revenue that compounds.
            </h2>
            <MagneticButton onClick={open} className="mt-7">
              Book a Fintech Demo Call <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative h-56 overflow-hidden rounded-[2rem] [clip-path:inset(0_round_2rem)] sm:h-64">
              <motion.img initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1.6, ease: EASE }} src={IMG.fintech} alt="Customer paying with a card at a payment terminal" className="h-full w-full object-cover object-[50%_35%]" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3341FF]/45 via-transparent to-transparent mix-blend-multiply" />
              <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 font-mono text-xs uppercase tracking-widest backdrop-blur">Every payment, frictionless</div>
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <article data-testid={`fintech-card-${s.id}`} className="grid h-full gap-8 rounded-3xl bg-[#F6F5F1]/60 p-7 ring-1 ring-black/5 sm:p-9">
                <s.Mock />
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{s.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#3F4652]">{s.text}</p>
                  <ul className="mt-5 space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm font-medium"><span className="h-1.5 w-1.5 rounded-full bg-[#3341FF]" />{p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
