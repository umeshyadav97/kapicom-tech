import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function HomeIntro() {
  return (
    <section className="section-pad bg-paper">
      <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">One connected partner</p>
        </div>
        <div>
          <h2 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-.055em] sm:text-5xl lg:text-[58px]">
            The digital side of business works better when{" "}
            <span className="serif text-teal">everything connects.</span>
          </h2>
          <p className="mt-7 max-w-2xl text-[15px] leading-8 text-muted">
            Your website, online store, marketing and everyday digital operations all influence one
            another. We bring those pieces together with clear thinking, thoughtful execution and
            support that continues.
          </p>
          <Link href="/about" className="text-link mt-7">
            Get to know us <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
