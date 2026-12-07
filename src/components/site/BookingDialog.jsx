import { createContext, useContext, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Loader2, ArrowRight, Calendar, ShieldCheck, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HOME } from "@/constants/testIds";
import { submitWeb3Form } from "@/lib/web3forms";

const BookingCtx = createContext({ open: () => {} });
export const useBooking = () => useContext(BookingCtx);

const EMPTY = { name: "", email: "", company: "", interest: "kolavia", teamSize: "11-50", message: "" };

const TEAM_SIZES = ["1-10", "11-50", "51-200", "200+"];

const BookingForm = ({ onDone }) => {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e?.target ? e.target.value : e }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitWeb3Form({
        subject: `Holcenic demo call request — ${form.name.trim()}`,
        name: form.name.trim(),
        email: form.email.trim(),
        replyto: form.email.trim(),
        company: form.company.trim() || "Not provided",
        interest: form.interest,
        team_size: form.teamSize,
        message: form.message.trim() || "No additional notes provided.",
        form_type: "Demo call request",
        source_page: window.location.pathname,
      });
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const field = "h-11 rounded-xl border-black/10 bg-[#F6F5F1] text-sm focus-visible:ring-[#3341FF]";
  return (
    <form onSubmit={submit} data-testid={HOME.bookingForm} className="mt-3 grid gap-3.5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="sr-only">Full name</label>
          <Input id="booking-name" name="name" autoComplete="name" required maxLength={120} placeholder="Full name *" value={form.name} onChange={set("name")} className={field} data-testid={HOME.bookingName} />
        </div>
        <div>
          <label htmlFor="booking-email" className="sr-only">Work email</label>
          <Input id="booking-email" name="email" autoComplete="email" required type="email" maxLength={180} placeholder="Work email *" value={form.email} onChange={set("email")} className={field} data-testid={HOME.bookingEmail} />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-company" className="sr-only">Company name</label>
          <Input id="booking-company" name="company" autoComplete="organization" maxLength={180} placeholder="Company name" value={form.company} onChange={set("company")} className={field} data-testid={HOME.bookingCompany} />
        </div>
        <Select value={form.interest} onValueChange={set("interest")}>
          <SelectTrigger className={field} aria-label="Focus area" data-testid={HOME.bookingDomain}><SelectValue placeholder="Focus area" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="kolavia" data-testid="booking-domain-kolavia">Kolavia (Creator PLG)</SelectItem>
            <SelectItem value="both" data-testid="booking-domain-both">Full Stack (Martech + Fintech)</SelectItem>
            <SelectItem value="martech" data-testid="booking-domain-martech">Martech & AEO/GEO</SelectItem>
            <SelectItem value="fintech" data-testid="booking-domain-fintech">Checkout & Billing</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <p className="mb-1.5 font-mono text-[11px] uppercase tracking-widest text-[#5B6270]">Team size</p>
        <div className="grid grid-cols-4 gap-2">
          {TEAM_SIZES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={form.teamSize === s}
              onClick={() => setForm((f) => ({ ...f, teamSize: s }))}
              className={`rounded-xl py-2 font-mono text-xs font-medium transition-colors ${form.teamSize === s ? "bg-[#0A0B0F] text-[#D7FF4F]" : "bg-[#F6F5F1] text-[#3F4652] hover:bg-black/5"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="booking-message" className="sr-only">What growth or product goals should we cover?</label>
        <Textarea id="booking-message" name="message" maxLength={3000} placeholder="What growth or product goals should we cover on the demo?" value={form.message} onChange={set("message")} className="min-h-[88px] rounded-xl border-black/10 bg-[#F6F5F1] text-sm focus-visible:ring-[#3341FF]" data-testid={HOME.bookingMessage} />
      </div>
      <button type="submit" disabled={loading} data-testid={HOME.bookingSubmit} className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#3341FF] text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(51,65,255,0.6)] transition-all hover:bg-[#0A0B0F] disabled:opacity-60">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Request a Demo Call <ArrowRight className="h-4 w-4" /></>}
      </button>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[#5B6270]">
        <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-[#3341FF]" /> 30-min live walkthrough</span>
        <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Tailored to your stack</span>
      </div>
    </form>
  );
};

export const BookingProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const change = (v) => { setOpen(v); if (!v) setTimeout(() => setDone(false), 300); };
  return (
    <BookingCtx.Provider value={{ open: () => setOpen(true) }}>
      {children}
      <Dialog open={open} onOpenChange={change}>
        <DialogContent data-lenis-prevent className="max-h-[92vh] overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 shadow-2xl sm:max-w-lg sm:p-8">
          {done ? (
            <div data-testid={HOME.bookingSuccess} className="py-8 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#3341FF]/10">
                <CheckCircle2 className="h-8 w-8 text-[#3341FF]" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold tracking-tight">Demo call requested.</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#4B5563]">Your request was sent. We’ll contact you using the email address you provided to arrange a time.</p>
              <button type="button" onClick={() => change(false)} className="mt-6 inline-flex rounded-full bg-[#0A0B0F] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#3341FF]">
                Back to page
              </button>
            </div>
          ) : (
            <>
              <DialogHeader className="text-left">
                <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#3341FF]/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#3341FF]">
                  <Sparkles className="h-3 w-3" /> Live Product Demo
                </div>
                <DialogTitle className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Book a Demo Call</DialogTitle>
                <DialogDescription className="text-[#4B5563]">Share a little context and we’ll contact you to arrange a product walkthrough.</DialogDescription>
              </DialogHeader>
              <BookingForm onDone={() => setDone(true)} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </BookingCtx.Provider>
  );
};
