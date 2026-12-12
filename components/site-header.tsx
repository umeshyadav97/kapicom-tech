"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site-data";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "nav-solid" : "nav-glass"}`}
    >
      <div className="mx-auto flex h-[96px] w-[calc(100%-40px)] max-w-[1680px] items-center gap-8 lg:w-[calc(100%-80px)]">
        <Link
          href="/"
          className="flex w-[230px] shrink-0 items-center xl:w-[250px]"
          aria-label="KAPICOM Digital Partners home"
        >
          <Image
            src="/kapicom-logo-white.png"
            alt="KAPICOM Digital Partners"
            width={2172}
            height={724}
            priority
            className="h-auto w-full"
          />
        </Link>
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-6 rounded-full bg-[#0D5151]/80 px-7 py-5 text-[13px] font-extrabold text-white lg:flex xl:gap-8 xl:px-9">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-mint"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden shrink-0 items-center gap-6 xl:flex">
          <Link
            href="/contact"
            className="text-xs font-semibold text-white/75 hover:text-white"
          >
            Get in touch
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-[#248C80] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#2FA496]"
          >
            Let&apos;s Talk <ArrowUpRight size={15} />
          </Link>
        </div>
        <button
          className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 text-white xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#102F32] px-6 py-6 xl:hidden">
          <nav className="flex flex-col gap-5 text-sm font-bold text-white">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="text-mint"
            >
              Let&apos;s Talk ↗
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
