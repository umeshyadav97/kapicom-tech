import { SectionHeading } from "@/components/section-heading";
import { CtaPanel } from "@/components/cta-panel";
import { services } from "@/lib/site-data";
import { ServiceDescription } from "@/components/service-description";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/services",
  "Website, E-commerce, SEO and Support Services",
  "KAPICOM offers website development, e-commerce and marketplace management, SEO, digital marketing and technical support in Bhadohi and across India.",
);
export default function ServicesPage() {
  return (
    <main className="pt-[82px]">
      <section className="bg-deep py-20 text-white ">
        <div className="container-shell">
          <p className="eyebrow !text-mint">WHAT WE DO</p>
          <h1 className="display-title mt-7 max-w-5xl text-5xl sm:text-6xl lg:text-7xl">
            Digital solutions that{" "}
            <span className="serif text-mint">solve real business challenges.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-white/70">
            From website and e-commerce development to search engine optimisation, store operations
            and ongoing technical support, we help businesses put the right digital tools and
            expertise in place.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/70">
            Based in Bhadohi, Uttar Pradesh, we support businesses in Varanasi, Mirzapur and across
            India. Whether you&apos;re taking your business online, selling across marketplaces or
            improving an existing digital presence, we bring practical expertise and hands-on
            execution.
          </p>
        </div>
      </section>
      <section className="section-pad bg-paper">
        <div className="container-shell">
          <SectionHeading
            eyebrow="HOW WE HELP"
            title={
              <>
                Four services. <span className="serif text-teal">One connected approach.</span>
              </>
            }
            // description="From establishing your online presence to managing everyday digital operations, we help businesses solve practical challenges with the right technology, platforms and expertise."
          />
          <div className="mt-10 divide-y divide-line border-y border-line sm:mt-12">
            {services.map((s) => (
              <article
                data-reveal
                key={s.slug}
                className="grid gap-4 py-7 sm:gap-5 sm:py-8 md:grid-cols-[64px_.7fr_1.3fr] md:items-start lg:grid-cols-[80px_.8fr_1.2fr]"
              >
                <span className="text-xs font-extrabold tracking-widest text-teal">{s.number}</span>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h2>
                <div className="max-w-2xl">
                  <p className="text-sm font-bold leading-6 text-ink">
                    <ServiceDescription service={s.slug} text={s.subtitle} />
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    <ServiceDescription service={s.slug} text={s.description} />
                  </p>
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
