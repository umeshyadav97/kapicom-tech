import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/button";
export function CtaPanel({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section-pad bg-paper">
      <div className="container-shell">
        <div className={`relative overflow-hidden rounded-[28px] bg-[#DCEAE4] ${compact ? "px-6 py-10 sm:px-7 sm:py-12" : "px-6 py-12 sm:px-8 sm:py-14 md:px-12 md:py-16"}`}>
          <div className="absolute -right-24 -top-40 h-[430px] w-[430px] rounded-full border border-[#9BBEB2]/40" />
          <div className="absolute -right-4 -top-24 h-[300px] w-[300px] rounded-full border border-[#9BBEB2]/40" />
          <div className="relative grid gap-7 sm:gap-9 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-teal">Your next chapter starts here</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.02] tracking-[-.06em] text-deep sm:mt-5 sm:text-5xl lg:text-6xl">
                Let&apos;s move your business forward.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#55706C] sm:mt-5">
                Tell us where you want to go. We&apos;ll help you work out what it takes to get there.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#55706C]">
                Whether you&apos;re building your digital presence, managing an online business or
                looking for new opportunities to grow, let&apos;s start a conversation.
              </p>
            </div>
            <Button href="/contact" className="w-fit">
              Start a Conversation <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
