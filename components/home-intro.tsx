import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/button";

export function HomeIntro() {
  return (
    <section className="section-pad bg-paper">
      <div className="container-shell grid gap-8 sm:gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
        <div>
          <p className="eyebrow">One connected partner</p>
        </div>
        <div>
          <h2 className="max-w-4xl text-3xl font-semibold leading-[1.08] tracking-[-.055em] sm:text-5xl lg:text-[58px]">
            The digital side of business works better when{" "}
            <span className="serif text-teal">everything connects.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted sm:mt-7 sm:leading-8">
            Your website, online store, marketing and everyday digital operations all influence one
            another. We bring those pieces together with clear thinking, thoughtful execution and
            support that continues.
          </p>
          {/* <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted sm:leading-8">
            We bring those pieces together with clear thinking, thoughtful execution and support
            that continues — helping your business build a stronger digital foundation and move
            forward with confidence.
          </p> */}
          <Button href="/about" variant="text" className="mt-7">
            Get to Know Us <ArrowUpRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
