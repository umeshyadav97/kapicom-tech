import { SectionHeading } from "@/components/section-heading";
import { CtaPanel } from "@/components/cta-panel";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/about",
  "Our Story",
  "Meet Umesh Yadav, KAPICOM founder. Discover the software experience, Bhadohi roots and practical digital approach behind the agency.",
);
export default function AboutPage() {
  return (
    <main className="pt-[82px]">
      <section className="relative overflow-hidden bg-deep py-20 text-white">
        <div className="container-shell relative z-10">
          <p className="eyebrow !text-mint">About KAPICOM</p>
          <h1 className="display-title mt-7 max-w-5xl text-5xl sm:text-6xl lg:text-7xl">
            Good partnerships create <span className="serif text-mint">better momentum.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-white/70">
            We bring technology, digital operations and growth services together to help businesses
            make confident progress.
          </p>
        </div>
        <div className="absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-2 top-4 h-[360px] w-[360px] rounded-full border border-white/10" />
      </section>
      <section className="section-pad bg-white">
        <div className="wide-shell grid items-center gap-10 sm:gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="order-2 lg:order-2">
            <p className="eyebrow">The person behind KAPICOM</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:mt-6 sm:text-5xl">
              Technology experience.{" "}
              <span className="serif text-teal">A vision beyond borders.</span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-muted sm:mt-7 sm:text-base sm:leading-8">
              I&apos;m Umesh Yadav, founder of KAPICOM Digital Partners. Over approximately six years
              in the software industry, I&apos;ve contributed to projects across e-commerce, fintech
              and digital platforms, working with businesses and teams in India and international
              markets including Mexico, the United States and Australia.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted sm:mt-5 sm:text-base sm:leading-8">
              That experience has shown me how the right technology can improve business
              operations, create stronger digital experiences and help companies reach more
              customers.
            </p>

            <div className="my-7 border-t border-line sm:my-8" />

            <p className="eyebrow">Why I started KAPICOM</p>
            <h3 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
              Rooted in Bhadohi. Connected to the world.
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              Coming from Bhadohi, a city recognised for its carpet industry, I&apos;ve seen the
              potential of businesses that have great products, skills and ideas but don&apos;t
              always have access to the right digital opportunities.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              I started KAPICOM with a bigger vision: to bring together technology, e-commerce and
              digital expertise to help businesses build their online presence, reach wider markets
              and grow with confidence.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              For me, this is about more than starting an agency. It&apos;s about creating
              meaningful digital opportunities for businesses, starting from my own roots in Bhadohi
              and reaching beyond borders.
            </p>
          </div>

          <div data-reveal className="relative order-1 mx-auto w-full max-w-[640px] overflow-hidden rounded-2xl bg-[#EAF1ED] lg:order-1 lg:mx-0 lg:max-w-none">
            <div className="aspect-[4/5] lg:aspect-[3/4]">
              <img
                src="/images/umesh-yadav-founder.png"
                alt="Umesh Yadav, Founder of KAPICOM Digital Partners"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-5 pt-20 text-white sm:p-6 sm:pt-24">
              <p className="text-xl font-semibold">Umesh Yadav</p>
              <p className="mt-1 text-sm text-white/75">Founder · KAPICOM Digital Partners</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                A clear way to <span className="serif text-teal">move forward.</span>
              </>
            }
            description="Good partnerships depend on more than ideas. These are the principles we bring to every project."
          />
          <div className="mt-10 grid border-y border-line sm:mt-12 md:grid-cols-3">
            {[
              [
                "01",
                "Clarity",
                "Straightforward communication, thoughtful planning and no unnecessary complexity.",
              ],
              [
                "02",
                "Ownership",
                "We take responsibility for the details and care about the quality of the outcome.",
              ],
              ["03", "Progress", "We focus on useful improvements that create value over time."],
            ].map(([number, title, description], index) => (
              <article
                data-reveal
                key={number}
                className={`grid grid-cols-[40px_1fr] gap-3 py-6 sm:gap-4 sm:py-7 md:grid-cols-1 md:gap-0 md:py-8 ${index > 0 ? "border-t border-line md:border-l md:border-t-0 md:pl-6 lg:pl-9" : ""} ${index < 2 ? "md:pr-6 lg:pr-9" : ""}`}
              >
                <span className="pt-1 text-xs font-extrabold tracking-[.16em] text-teal">
                  {number}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-ink sm:text-2xl">{title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-7 text-muted">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaPanel />
    </main>
  );
}
