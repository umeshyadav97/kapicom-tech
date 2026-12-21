import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/button";
import { SectionHeading } from "@/components/section-heading";
import { CtaPanel } from "@/components/cta-panel";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/insights",
  "Digital Business, E-commerce and SEO Insights",
  "Practical perspectives from KAPICOM Digital Partners on websites, e-commerce, local SEO, digital marketing, product operations and business technology.",
);

const topics = [
  {
    number: "01",
    topic: "Building Your Digital Presence",
    question: "Does your business really need a website?",
    description:
      "Understand how a professional website can help establish credibility, showcase your products and make your business easier to discover.",
    category: "Digital Strategy",
  },
  {
    number: "02",
    topic: "E-commerce & Marketplaces",
    question: "Taking your products beyond your local market.",
    description:
      "Explore how platforms like Amazon, Etsy and Walmart can help product-based businesses reach customers in wider markets.",
    category: "E-commerce",
  },
  {
    number: "03",
    topic: "Local Business Growth",
    question: "Is your business easy to find on Google?",
    description:
      "Learn how Google Business Profile, local SEO and accurate business information can help nearby customers discover your business.",
    category: "Digital Marketing",
  },
  {
    number: "04",
    topic: "Websites & Technology",
    question: "What makes a business website actually useful?",
    description:
      "Explore the important elements behind a professional website, from performance and mobile experience to clear content and customer enquiries.",
    category: "Technology",
  },
  {
    number: "05",
    topic: "Product & Catalogue Management",
    question: "Why organised product information matters for online selling.",
    description:
      "Understand how product descriptions, images, categories and structured catalogues create better shopping experiences.",
    category: "E-commerce Operations",
  },
  {
    number: "06",
    topic: "AI & Digital Innovation",
    question: "Where can AI make a real difference to your business?",
    description:
      "Discover practical ways businesses can use AI to simplify everyday tasks, improve digital experiences and work more efficiently.",
    category: "AI & Technology",
  },
];

export default function InsightsPage() {
  return (
    <main className="pt-[72px] sm:pt-[80px] xl:pt-[84px]">
      <section className="bg-deep py-20 text-white sm:py-24 md:py-28">
        <div className="container-shell">
          <p className="eyebrow !text-mint">Insights</p>
          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.2em] text-white/55 sm:text-xs">
            Ideas, knowledge &amp; perspectives
          </p>
          <h1 className="display-title mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl">
            Better understanding.{" "}
            <span className="serif text-mint">Smarter digital decisions.</span>
          </h1>
          <div className="mt-7 grid max-w-4xl gap-4 text-sm leading-7 text-white/70 sm:mt-8 sm:text-base sm:leading-8 md:grid-cols-2 md:gap-8">
            <p>
              Practical insights, useful guides and perspectives on websites, e-commerce, digital
              marketing and the technology shaping modern businesses.
            </p>
            <p>
              We share what we learn, what we build and what businesses should consider when making
              their next digital move.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Explore our insights"
            title={
              <>
                Ideas worth <span className="serif text-teal">putting into action.</span>
              </>
            }
          />
          <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {topics.map((topic) => (
              <article
                data-reveal
                key={topic.number}
                className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-extrabold tracking-[.16em] text-teal">
                    {topic.number}
                  </span>
                  <span className="rounded-full bg-[#EAF1ED] px-3 py-1.5 text-[10px] font-bold text-teal">
                    {topic.category}
                  </span>
                </div>
                <p className="mt-6 text-[10px] font-extrabold uppercase leading-5 tracking-[.15em] text-muted">
                  {topic.topic}
                </p>
                <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
                  {topic.question}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">{topic.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaPanel />
    </main>
  );
}
