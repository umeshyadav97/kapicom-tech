import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/button";

export function Hero() {
  return (
    <section className="photo-grain relative flex min-h-[560px] items-start overflow-hidden bg-[#102F32] text-white sm:min-h-[580px] md:min-h-[720px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=90')",
        }}
      />
      <div className="image-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#062729]/25 via-transparent to-[#062729]/10" />
      <div className="container-shell relative z-10 pb-10 pt-36 sm:pb-12 sm:pt-40 md:pb-10 md:pt-56">
        <p className="mb-4 max-w-[34rem] text-[11px] font-extrabold leading-5 tracking-[.12em] text-mint sm:mb-5 sm:text-xs md:text-sm">
          KAPICOM DIGITAL PARTNERS &middot; YOUR CONNECTED GROWTH PARTNER
        </p>
        <h1 className="display-title max-w-[760px] text-[clamp(2.35rem,8vw,5rem)] sm:text-[clamp(2.75rem,6vw,5rem)] md:text-[clamp(3.25rem,5.3vw,5rem)]">
          Make your next move <span className="serif text-mint">matter.</span>
        </h1>
        <div className="mt-5 max-w-[680px] sm:mt-6">
          <p className="max-w-[650px] text-[15px] leading-6 text-white/85 sm:text-base sm:leading-7 md:text-lg md:leading-8">
            Your <span className="font-bold text-mint">digital growth partner</span> for websites,
            e-commerce and online operations. We help businesses in Bhadohi, Varanasi and across
            India build their online presence, manage digital storefronts and reach more customers
            through SEO, digital marketing and ongoing technical support.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <form action="/services" className="w-fit max-w-full">
              <Button type="submit" className="max-w-full shadow-lg shadow-black/15 focus-visible:ring-mint focus-visible:ring-offset-[#102F32]">
                <span>Explore Our Services</span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/65">
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </span>
              </Button>
            </form>
            <Button href="/contact" variant="secondaryDark" className="min-h-12 w-fit">
              Let&apos;s Talk <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-extrabold uppercase tracking-[.16em] text-white/55 sm:mt-8 sm:gap-x-4 sm:text-[10px] md:mt-12">
          <span className="h-px w-10 bg-mint" />
          <span>Build</span>
          <span>&middot;</span>
          <span>Manage</span>
          <span>&middot;</span>
          <span>Grow</span>
          <span>&middot;</span>
          <span>Support</span>
        </div>
      </div>
      <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] text-white/60 lg:flex">
        <ArrowDown size={15} /> Scroll to explore
      </div>
    </section>
  );
}
