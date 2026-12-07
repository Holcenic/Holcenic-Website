import { Logo } from "./Primitives";

const WORDS = ["Kolavia PLG", "Brand Marketing", "Influencer Marketing", "Conversion Landing Pages", "AEO · GEO · SEO", "Checkout Development", "Subscription Billing"];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {WORDS.map((w, i) => (
      <span key={w} className="flex items-center">
        <span className={`font-display whitespace-nowrap px-6 text-4xl font-semibold tracking-tight sm:px-10 sm:text-6xl ${i % 2 ? "font-serif font-normal italic text-[#3341FF]" : ""}`}>{w}</span>
        <Logo className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section data-testid="editorial-marquee" className="overflow-hidden border-y border-black/10 bg-white py-8 sm:py-10">
    <div className="marquee-track flex w-max">
      <Row />
      <Row hidden />
    </div>
  </section>
);
