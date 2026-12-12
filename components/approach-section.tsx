import { Quote } from "lucide-react";

export function ApproachSection() {
  return (
    <section className="bg-deep py-20 text-white">
      <div className="container-shell grid gap-10 md:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="eyebrow !text-mint">A considered approach</p>
        </div>
        <div>
          <Quote size={28} className="text-mint" />
          <h2 className="mt-6 max-w-4xl text-3xl font-medium leading-[1.2] tracking-[-.04em] sm:text-4xl">
            We believe good digital work should make business feel simpler, clearer and more
            connected.
          </h2>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[.18em] text-mint">
            The KAPICOM approach
          </p>
        </div>
      </div>
    </section>
  );
}
