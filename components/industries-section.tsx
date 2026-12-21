import { SectionHeading } from "@/components/section-heading";
import { industries } from "@/lib/site-data";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/button";

export function IndustriesSection() {
  return (
    <section id="industries" className="section-pad bg-deep text-white">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Who we work with"
          title={
            <>
              Built around the way <span className="serif text-mint">you do business.</span>
            </>
          }
          description="Different businesses have different challenges. We shape the right combination of services around your goals, customers and stage of growth."
          light
        />
        <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {industries.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                data-reveal
                key={item.title}
                className="group min-w-0 rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-colors duration-200 hover:border-mint/40 hover:bg-white/[0.07] sm:p-6 lg:p-5 xl:p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-mint/75">
                    Sector 0{index + 1}
                  </p>
                  <Icon size={21} strokeWidth={1.5} className="text-mint" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/65">{item.text}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-8">
          <Button href="/services" variant="primary">
            Explore Relevant Services <ArrowUpRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
