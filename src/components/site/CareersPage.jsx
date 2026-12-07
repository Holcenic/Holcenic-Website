import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowRight, ArrowUpRight, Briefcase, CheckCircle2, Globe2, Loader2, MapPin, Sparkles, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Eyebrow, MagneticButton, Reveal } from "./Primitives";
import { useBooking } from "./BookingDialog";
import { submitWeb3Form } from "@/lib/web3forms";

const DEPARTMENTS = ["All", "Engineering", "Product & Design", "Growth & Martech", "Fintech"];

export const OPEN_ROLES = [
  {
    id: "senior-fullstack-kolavia",
    title: "Senior Full-Stack Engineer (Kolavia PLG)",
    department: "Engineering",
    location: "Remote · India / Global",
    type: "Full-time",
    comp: "$90k – $135k + Equity",
    summary: "Own core self-serve onboarding, magic-link brief workflows, and real-time creator collaboration features in Kolavia.",
    requirements: [
      "4+ years building production React, Node.js/Python, and PostgreSQL web apps.",
      "Deep product intuition for onboarding velocity, latency, and PLG activation loops.",
      "Experience shipping telemetry-instrumented B2B SaaS workflows end-to-end.",
    ],
  },
  {
    id: "staff-fintech-engineer",
    title: "Staff Payments & Billing Engineer",
    department: "Fintech",
    location: "Remote · Bengaluru / Hybrid",
    type: "Full-time",
    comp: "$110k – $155k + Equity",
    summary: "Architect multi-rail checkouts, metered subscription billing, proration engines, and automated dunning recovery.",
    requirements: [
      "5+ years integrating Stripe, Razorpay, Adyen, or ledger-grade billing pipelines.",
      "Strong grasp of idempotency, webhook reliability, and multi-currency tax/invoicing.",
      "Track record reducing checkout friction and involuntary churn at scale.",
    ],
  },
  {
    id: "product-designer-saas",
    title: "Lead Product Designer — SaaS & Design Systems",
    department: "Product & Design",
    location: "Remote",
    type: "Full-time",
    comp: "$85k – $125k + Equity",
    summary: "Craft high-clarity B2B interfaces across Kolavia workspaces, conversion landing systems, and executive analytics.",
    requirements: [
      "Portfolio of crisp B2B SaaS products with obsessive typography and interaction polish.",
      "Fluency with Figma tokens, Radix/shadcn patterns, and motion choreography.",
      "Comfortable pairing directly with frontend engineers to ship pixel-true UI.",
    ],
  },
  {
    id: "growth-engineer-aeo",
    title: "Growth Engineer — AEO, GEO & Conversion",
    department: "Growth & Martech",
    location: "Remote",
    type: "Full-time",
    comp: "$75k – $110k + Equity",
    summary: "Build programmatic entity architecture, answer-engine experiments, and rapid CRO landing experiences for partner brands.",
    requirements: [
      "Hands-on experience across technical SEO, LLM answer optimization, and web performance.",
      "Ability to code React landing experiences, A/B experiments, and attribution pipelines.",
      "Strong analytical mindset focused on pipeline and qualified demo conversions.",
    ],
  },
  {
    id: "creator-ecosystem-lead",
    title: "Founding Creator Partnerships Lead (Kolavia)",
    department: "Growth & Martech",
    location: "Remote · Mumbai / Delhi / Global",
    type: "Full-time",
    comp: "$70k – $105k + Equity",
    summary: "Scale Kolavia's creator supply network and turn flagship brand campaigns into compounding viral loops.",
    requirements: [
      "3+ years leading creator programs or marketplace supply growth for D2C/SaaS brands.",
      "Data-driven approach to creator-audience fit, brief velocity, and retention.",
      "Excited to work closely with product engineering to automate manual workflows.",
    ],
  },
];

const PERKS = [
  [Globe2, "Remote-first & async", "Work from anywhere with high-trust ownership and minimal meeting bloat."],
  [Zap, "2-week product sprints", "We ship real product and measurable growth outcomes—no endless slide decks."],
  [Sparkles, "Meaningful equity", "Competitive salary plus direct ownership in Holcenic and Kolavia upside."],
];

export const CareersPage = () => {
  const { open } = useBooking();
  const [dept, setDept] = useState("All");
  const [role, setRole] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [app, setApp] = useState({ name: "", email: "", portfolio: "", note: "" });

  const filtered = useMemo(
    () => OPEN_ROLES.filter((r) => dept === "All" || r.department === dept),
    [dept],
  );

  const openRole = (r) => {
    setRole(r);
    setSubmitted(false);
    setSubmitError("");
    setApp({ name: "", email: "", portfolio: "", note: "" });
  };

  const submitApp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError("");
    try {
      await submitWeb3Form({
        subject: `Holcenic application — ${role.title}`,
        name: app.name.trim(),
        email: app.email.trim(),
        replyto: app.email.trim(),
        role: role.title,
        department: role.department,
        portfolio: app.portfolio.trim(),
        message: app.note.trim() || "No additional notes provided.",
        form_type: "Job application",
        source_page: window.location.pathname,
      });
      setSubmitted(true);
      setApp({ name: "", email: "", portfolio: "", note: "" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not send your application. Please try again.";
      setSubmitError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 sm:pt-36">
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Eyebrow>Careers at Holcenic · {OPEN_ROLES.length} Open Roles</Eyebrow>
            <h1 className="font-display mt-5 text-4xl font-bold leading-[1] tracking-[-0.04em] sm:text-6xl">
              Build growth systems like a <em className="font-serif font-normal italic text-[#3341FF]">product team.</em>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3F4652] sm:text-lg">
              We are a tight-knit team of engineers, designers, and growth operators building Kolavia and revenue infrastructure for ambitious brands.
            </p>
          </div>
          <MagneticButton variant="accent" onClick={open} data-testid="careers-book-demo-cta">
            Book a Demo Call <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </Reveal>

        {/* Perks */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PERKS.map(([Icon, title, text], i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="h-full rounded-3xl bg-white p-7 ring-1 ring-black/5">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0A0B0F] text-[#D7FF4F]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-display mt-5 text-xl font-bold tracking-tight">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#3F4652]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Department Filter */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight">Open Positions</h2>
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDept(d)}
                aria-pressed={dept === d}
                data-testid={`careers-filter-${d.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  dept === d ? "bg-[#0A0B0F] text-[#D7FF4F]" : "bg-white text-[#3F4652] ring-1 ring-black/5 hover:bg-black/5"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Roles List */}
        <div className="mt-6 space-y-4">
          {filtered.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.04}>
              <article
                data-testid={`career-role-${r.id}`}
                className="group flex flex-col justify-between gap-6 rounded-3xl bg-white p-6 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-28px_rgba(10,11,15,0.2)] sm:flex-row sm:items-center sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#3341FF]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#3341FF]">
                      {r.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#5B6270]">
                      <MapPin className="h-3.5 w-3.5" /> {r.location}
                    </span>
                    <span className="font-mono text-xs text-[#0A0B0F]">{r.comp}</span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-bold tracking-tight group-hover:text-[#3341FF]">
                    {r.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#3F4652]">{r.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openRole(r)}
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#0A0B0F] px-5 py-3 text-xs font-semibold text-white transition-colors group-hover:bg-[#3341FF] sm:self-center"
                >
                  View &amp; Apply <ArrowUpRight className="h-4 w-4" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Role & Application Modal */}
      <Dialog open={!!role} onOpenChange={(v) => !v && setRole(null)}>
        <DialogContent data-lenis-prevent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 sm:max-w-xl sm:p-8">
          {role && (
            submitted ? (
              <div className="py-8 text-center" data-testid="career-apply-success">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#3341FF]/10">
                  <CheckCircle2 className="h-8 w-8 text-[#3341FF]" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-bold">Application received.</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-[#4B5563]">
                  Thanks for applying for <strong>{role.title}</strong>. Your application has been sent to the Holcenic team.
                </p>
                <button
                  type="button"
                  onClick={() => setRole(null)}
                  className="mt-6 rounded-full bg-[#0A0B0F] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#3341FF]"
                >
                  Back to Careers
                </button>
              </div>
            ) : (
              <>
                <DialogHeader className="text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#3341FF]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#3341FF]">
                      <Briefcase className="h-3 w-3" /> {role.department}
                    </span>
                    <span className="font-mono text-xs text-[#5B6270]">{role.location} · {role.comp}</span>
                  </div>
                  <DialogTitle className="font-display mt-3 text-2xl font-bold tracking-tight">
                    {role.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-[#3F4652]">{role.summary}</DialogDescription>
                </DialogHeader>

                <div className="mt-4 rounded-2xl bg-[#F6F5F1] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#5B6270]">What we look for</p>
                  <ul className="mt-2.5 space-y-2">
                    {role.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5 text-sm text-[#0A0B0F]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3341FF]" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <form onSubmit={submitApp} className="mt-5 grid gap-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="application-name" className="sr-only">Full name</label>
                      <Input
                        id="application-name"
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={120}
                        placeholder="Full name *"
                        value={app.name}
                        onChange={(e) => setApp((a) => ({ ...a, name: e.target.value }))}
                        className="h-11 rounded-xl border-black/10 bg-[#F6F5F1]"
                      />
                    </div>
                    <div>
                      <label htmlFor="application-email" className="sr-only">Email</label>
                      <Input
                        id="application-email"
                        name="email"
                        autoComplete="email"
                        required
                        type="email"
                        maxLength={180}
                        placeholder="Email *"
                        value={app.email}
                        onChange={(e) => setApp((a) => ({ ...a, email: e.target.value }))}
                        className="h-11 rounded-xl border-black/10 bg-[#F6F5F1]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="application-portfolio" className="sr-only">LinkedIn, GitHub or portfolio URL</label>
                    <Input
                      id="application-portfolio"
                      name="portfolio"
                      type="url"
                      autoComplete="url"
                      required
                      maxLength={300}
                      placeholder="LinkedIn / GitHub / Portfolio URL *"
                      value={app.portfolio}
                      onChange={(e) => setApp((a) => ({ ...a, portfolio: e.target.value }))}
                      className="h-11 rounded-xl border-black/10 bg-[#F6F5F1]"
                    />
                  </div>
                  <div>
                    <label htmlFor="application-note" className="sr-only">Product or growth system you have shipped</label>
                    <Textarea
                      id="application-note"
                      name="message"
                      maxLength={3000}
                      placeholder="What's the proudest product or growth system you've shipped?"
                      value={app.note}
                      onChange={(e) => setApp((a) => ({ ...a, note: e.target.value }))}
                      className="min-h-[84px] rounded-xl border-black/10 bg-[#F6F5F1]"
                    />
                  </div>
                  {submitError && (
                    <p role="alert" className="text-sm text-red-700">{submitError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#3341FF] text-sm font-semibold text-white hover:bg-[#0A0B0F] disabled:opacity-60"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Submit Application <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>
              </>
            )
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
