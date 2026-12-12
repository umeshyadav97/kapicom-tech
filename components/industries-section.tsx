import { SectionHeading } from "@/components/section-heading";
import { industries } from "@/lib/site-data";

export function IndustriesSection() {
  return (
    <section id="industries" className="section-pad bg-[#EAF1ED]">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Who we work with"
          title={
            <>
              Built around the way <span className="serif text-teal">you do business.</span>
            </>
          }
          description="Different businesses have different challenges. We shape the right combination of services around your goals, customers and stage of growth."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-[#D5E1DC] bg-white/70 p-7"
              >
                <Icon size={24} className="text-teal" />
                <h3 className="mt-10 text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
