import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#082B2E] text-white">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-[1.3fr_.7fr_.7fr]">
        <div>
          <Link
            href="/"
            aria-label="KAPICOM Digital Partners home"
            className="inline-flex w-[220px]"
          >
            <Image
              src="/kapicom-logo-white.png"
              alt="KAPICOM Digital Partners"
              width={2172}
              height={724}
              className="h-auto w-full"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
            A connected digital partner to build, manage and grow what&apos;s next for your
            business.
          </p>
        </div>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-mint">Explore</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
            <Link className="transition-colors duration-200 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint" href="/services">What We Do</Link>
            <Link className="transition-colors duration-200 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint" href="/#industries">Industries</Link>
            <Link className="transition-colors duration-200 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint" href="/work">Our Work</Link>
            <Link className="transition-colors duration-200 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint" href="/about">About Us</Link>
            <Link className="transition-colors duration-200 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint" href="/insights">Insights</Link>
            <Link className="transition-colors duration-200 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint" href="/contact">Get in Touch</Link>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-mint">
            Get in Touch
          </p>
          <a
            href="mailto:dev.umeshyadav97@gmail.com"
            className="mt-5 inline-flex items-center gap-2 text-sm text-white/80 transition-colors duration-200 hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
          >
            dev.umeshyadav97@gmail.com <ArrowUpRight size={14} />
          </a>
          <p className="mt-3 text-xs text-white/45">Working with businesses worldwide.</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col justify-between gap-3 py-5 text-[11px] text-white/45 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} KAPICOM Digital Partners. All rights reserved.</span>
          <span>Build. Manage. Grow.</span>
        </div>
      </div>
    </footer>
  );
}
