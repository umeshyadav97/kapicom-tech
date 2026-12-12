import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="photo-grain relative flex min-h-[760px] items-end overflow-hidden bg-[#102F32] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=90')",
        }}
      />
      <div className="image-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#062729]/25 via-transparent to-[#062729]/10" />
      <div className="container-shell relative z-10 pb-20 pt-44 md:pb-28">
        <p className="mb-7 text-sm font-extrabold tracking-wide text-mint">
          KAPICOM Digital Partners · Your connected growth partner
        </p>
        <h1 className="display-title max-w-[850px] text-[clamp(3rem,6vw,6rem)]">
          Make your next move <span className="serif text-mint">matter.</span>
        </h1>
        <div className="mt-8 grid max-w-4xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-[650px] text-base leading-8 text-white/80 md:text-lg">
            From digital foundations to day-to-day operations and sustainable growth, we bring the
            expertise and execution to keep your business moving forward.
          </p>
          <Link href="/services" className="btn-light w-fit">
            Explore our capabilities <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="mt-16 flex items-center gap-4 text-[10px] font-extrabold uppercase tracking-[.22em] text-white/55">
          <span className="h-px w-10 bg-mint" />
          <span>Build</span>
          <span>·</span>
          <span>Manage</span>
          <span>·</span>
          <span>Grow</span>
          <span>·</span>
          <span>Support</span>
        </div>
      </div>
      <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] text-white/60 lg:flex">
        <ArrowDown size={15} /> Scroll to explore
      </div>
    </section>
  );
}
