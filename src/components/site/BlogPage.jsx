import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Search, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Eyebrow, MagneticButton, Reveal } from "./Primitives";
import { useBooking } from "./BookingDialog";

const CATEGORIES = ["All", "Kolavia PLG", "AEO & Search", "Fintech & Billing", "Growth Engineering"];

const POSTS = [
  {
    id: "kolavia-viral-loop",
    featured: true,
    category: "Kolavia PLG",
    title: "How Kolavia's Magic-Link Briefs Drive a 2.4× Creator Viral Loop",
    excerpt: "Why forcing creators and partner brands through sales demos kills velocity—and how zero-friction workspace invites turn every campaign into an acquisition channel.",
    date: "Dec 2026",
    readTime: "6 min read",
    author: "Aarav Mehta · Head of Product",
    takeaways: [
      "Pre-populate creator fit scores from a single brand URL in under 60 seconds.",
      "Replace PDF briefs and email threads with 1-click magic-link approvals.",
      "Turn automated payout milestones into organic creator-to-brand referrals.",
    ],
    body: [
      "Most creator platforms treat onboarding like an enterprise procurement cycle: book a call, wait 5 days for a sandbox, upload spreadsheets, and chase creators across DMs. By the time the first reel ships, momentum is gone.",
      "Inside Kolavia, we flipped the funnel into a product-led loop. A brand drops its domain URL and immediately sees audience-matched creators before hitting any paywall. Sending the first brief generates a shared magic link—creators accept deliverables, sign contracts, and receive milestone payouts in one workspace.",
      "Every completed campaign turns the creator into an advocate: they claim a verified Kolavia portfolio and invite their other brand partners into the same workflow, producing a 2.4× organic invite multiplier.",
    ],
  },
  {
    id: "aeo-geo-playbook",
    category: "AEO & Search",
    title: "Getting Cited by ChatGPT & Perplexity: The 2026 AEO/GEO Playbook",
    excerpt: "Classic blue-link SEO is only half the funnel. Here is how B2B and D2C brands structure entity authority, comparison tables, and verifiable proof to win AI answers.",
    date: "Nov 2026",
    readTime: "5 min read",
    author: "Nadia Kapoor · Martech Lead",
    takeaways: [
      "Structure product pages around direct buyer prompts and verifiable specs.",
      "Pair creator social proof with structured schema so LLMs corroborate claims.",
      "Track citation share across ChatGPT, Perplexity, and AI Overviews weekly.",
    ],
    body: [
      "Buyers no longer open ten browser tabs to shortlist software or skincare. They ask an answer engine for the top three options and click the cited winner.",
      "Winning AEO and GEO requires clear entity positioning, machine-readable proof points, and third-party corroboration from authentic creators and customer case studies.",
      "When Martech content and Kolavia creator reviews reinforce the same positioning claims, answer engines treat your brand as the consensus recommendation.",
    ],
  },
  {
    id: "checkout-revenue-leak",
    category: "Fintech & Billing",
    title: "Why 6.8% of Recurring Revenue Leaks Quietly at Checkout & Renewal",
    excerpt: "Acquisition gets the budget, yet clunky local payment rails, missing smart retries, and rigid plan upgrades silently drain hard-won pipeline.",
    date: "Nov 2026",
    readTime: "7 min read",
    author: "Rohan Iyer · Fintech Architecture",
    takeaways: [
      "Support local wallets, UPI, and 1-click cards without extra redirects.",
      "Use intelligent dunning windows before marking a subscription churned.",
      "Design self-serve plan proration so expansion happens without support tickets.",
    ],
    body: [
      "Teams routinely spend six figures driving top-of-funnel traffic only to send ready-to-buy customers into a multi-step checkout that lacks local payment methods.",
      "Even after conversion, involuntary churn from expired cards and naive retry schedules erodes net dollar retention month after month.",
      "Holcenic engineers checkout flows and subscription billing as core growth surfaces—combining sub-second payment rendering with automated failed-payment recovery.",
    ],
  },
  {
    id: "time-to-aha-60s",
    category: "Growth Engineering",
    title: "Engineering a 60-Second Time-to-Aha for B2B SaaS Buyers",
    excerpt: "How interactive ROI calculators, live product previews, and instant sandboxes convert high-intent visitors into qualified demo calls.",
    date: "Oct 2026",
    readTime: "4 min read",
    author: "Samira Verma · Growth Engineering",
    takeaways: [
      "Put the primary conversion action and product proof front-and-center on load.",
      "Let buyers model their own funnel numbers before talking to sales.",
      "Replace generic contact forms with stack-aware demo agendas.",
    ],
    body: [
      "B2B buyers evaluate half your product in the first 30 seconds on your homepage. Vague taglines and hidden pricing create friction before the conversation even begins.",
      "By surfacing live interactive telemetry, real funnel leak calculators, and a focused Book a Demo Call flow right at the center of the experience, qualified teams self-educate and book with high intent.",
    ],
  },
];

export const BlogPage = () => {
  const { open } = useBooking();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activePost, setActivePost] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <div className="min-h-screen pt-28 sm:pt-36">
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Eyebrow>Holcenic Journal · Insights</Eyebrow>
            <h1 className="font-display mt-5 text-4xl font-bold leading-[1] tracking-[-0.04em] sm:text-6xl">
              Playbooks for <em className="font-serif font-normal italic text-[#3341FF]">product-led</em> growth &amp; revenue.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3F4652] sm:text-lg">
              Field notes from our engineers and growth strategists on Kolavia PLG loops, AI answer visibility, and high-converting billing architecture.
            </p>
          </div>
          <MagneticButton variant="accent" onClick={open} data-testid="blog-book-demo-cta">
            Book a Demo Call <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </Reveal>

        {/* Filter & Search Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-3xl bg-white p-4 ring-1 ring-black/5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                data-testid={`blog-filter-${c.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  category === c ? "bg-[#0A0B0F] text-[#D7FF4F]" : "bg-[#F6F5F1] text-[#3F4652] hover:bg-black/5"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6270]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="h-10 w-full rounded-full border border-black/10 bg-[#F6F5F1] pl-9 pr-4 text-sm outline-none focus:border-[#3341FF]"
            />
          </div>
        </div>

        {/* Featured Post */}
        {featured ? (
          <Reveal className="mt-8">
            <article
              onClick={() => setActivePost(featured)}
              data-testid={`blog-card-${featured.id}`}
              className="group grid cursor-pointer gap-8 overflow-hidden rounded-[2rem] bg-[#0A0B0F] p-7 text-white shadow-[0_30px_80px_-30px_rgba(10,11,15,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:p-10 lg:grid-cols-[1.2fr_0.8fr]"
            >
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D7FF4F] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A0B0F]">
                      <Sparkles className="h-3 w-3" /> Featured · {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-white/70">
                      <Clock className="h-3.5 w-3.5" /> {featured.readTime}
                    </span>
                  </div>
                  <h2 className="font-display mt-5 text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8BCC6]">{featured.excerpt}</p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-white/75">{featured.author} · {featured.date}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D7FF4F] group-hover:underline">
                    Read article <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                <p className="font-mono text-xs uppercase tracking-widest text-[#D7FF4F]">Key Takeaways</p>
                <ul className="mt-4 space-y-3">
                  {featured.takeaways.map((t, i) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-white/90">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#3341FF] font-mono text-xs font-bold">
                        0{i + 1}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ) : (
          <div className="mt-10 rounded-3xl bg-white p-12 text-center ring-1 ring-black/5">
            <p className="font-display text-xl font-bold">No matching articles found.</p>
            <p className="mt-2 text-sm text-[#5B6270]">Try clearing the search query or switching categories.</p>
          </div>
        )}

        {/* Article Grid */}
        {rest.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.05}>
                <article
                  onClick={() => setActivePost(post)}
                  data-testid={`blog-card-${post.id}`}
                  className="group flex h-full cursor-pointer flex-col justify-between rounded-3xl bg-white p-7 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(10,11,15,0.22)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#3341FF]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#3341FF]">
                        {post.category}
                      </span>
                      <span className="font-mono text-xs text-[#5B6270]">{post.readTime}</span>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-bold leading-snug tracking-tight group-hover:text-[#3341FF]">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#3F4652]">{post.excerpt}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4 text-xs text-[#5B6270]">
                    <span>{post.date}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0A0B0F] group-hover:text-[#3341FF]">
                      Read <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Article Reader Dialog */}
      <Dialog open={!!activePost} onOpenChange={(v) => !v && setActivePost(null)}>
        <DialogContent data-lenis-prevent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 sm:max-w-2xl sm:p-8">
          {activePost && (
            <>
              <DialogHeader className="text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3341FF]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#3341FF]">
                    <BookOpen className="h-3 w-3" /> {activePost.category}
                  </span>
                  <span className="font-mono text-xs text-[#5B6270]">{activePost.readTime} · {activePost.date}</span>
                </div>
                <DialogTitle className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  {activePost.title}
                </DialogTitle>
                <DialogDescription className="text-xs font-medium text-[#5B6270]">
                  By {activePost.author}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#2C313A] sm:text-base">
                {activePost.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-[#F6F5F1] p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#3341FF]">Summary Checklist</p>
                <ul className="mt-3 space-y-2">
                  {activePost.takeaways.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm font-medium text-[#0A0B0F]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3341FF]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-black/10 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs text-[#5B6270]">Want to implement this architecture on your stack?</p>
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    open();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3341FF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0A0B0F]"
                >
                  Book a Demo Call <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
